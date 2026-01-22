import express from 'express';
import cors from 'cors';
import { Resend } from 'resend';
import dotenv from 'dotenv';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);
const db = new Database('nexus.db');

// Middleware
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'active'
  );

  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS newsletters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    content TEXT NOT NULL,
    sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    recipients_count INTEGER DEFAULT 0
  );
`);

// Create default admin (username: suraj, password: nexus2026)
const createDefaultAdmin = () => {
    try {
        const existingAdmin = db.prepare('SELECT * FROM admins WHERE username = ?').get('suraj');
        if (!existingAdmin) {
            const hashedPassword = bcrypt.hashSync('nexus2026', 10);
            db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('suraj', hashedPassword);
            console.log('✓ Default admin created (username: suraj, password: nexus2026)');
        }
    } catch (error) {
        console.error('Error creating default admin:', error);
    }
};

createDefaultAdmin();

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Auth middleware
const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};

// Public routes

// Subscribe endpoint
app.post('/api/subscribe', async (req, res) => {
    const { email } = req.body;

    if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Invalid email address' });
    }

    try {
        // Check if already subscribed
        const existing = db.prepare('SELECT * FROM subscribers WHERE email = ?').get(email);

        if (existing) {
            if (existing.status === 'active') {
                return res.status(400).json({ error: 'Email already subscribed' });
            } else {
                // Reactivate subscription
                db.prepare('UPDATE subscribers SET status = ?, subscribed_at = CURRENT_TIMESTAMP WHERE email = ?')
                    .run('active', email);
            }
        } else {
            // Add new subscriber
            db.prepare('INSERT INTO subscribers (email) VALUES (?)').run(email);
        }

        // Send welcome email using Resend
        const { data, error } = await resend.emails.send({
            from: 'NEXUS <onboarding@resend.dev>',
            to: [email],
            subject: 'Welcome to NEXUS - The Future is Now! 🚀',
            html: getWelcomeEmailHTML(email),
        });

        if (error) {
            console.error('Resend error:', error);
            // Don't fail if email sending fails
        }

        res.json({
            success: true,
            message: 'Successfully subscribed!'
        });

    } catch (error) {
        console.error('Subscription error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Admin routes

// Login
app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;

    try {
        const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);

        if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: admin.id, username: admin.username }, JWT_SECRET, {
            expiresIn: '7d'
        });

        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            sameSite: 'lax'
        });

        res.json({ success: true, username: admin.username });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Logout
app.post('/api/admin/logout', (req, res) => {
    res.clearCookie('token');
    res.json({ success: true });
});

// Check auth status
app.get('/api/admin/me', authMiddleware, (req, res) => {
    res.json({ username: req.user.username });
});

// Get all subscribers
app.get('/api/admin/subscribers', authMiddleware, (req, res) => {
    try {
        const subscribers = db.prepare('SELECT * FROM subscribers WHERE status = ? ORDER BY subscribed_at DESC')
            .all('active');
        res.json({ subscribers, count: subscribers.length });
    } catch (error) {
        console.error('Error fetching subscribers:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get newsletter history
app.get('/api/admin/newsletters', authMiddleware, (req, res) => {
    try {
        const newsletters = db.prepare('SELECT * FROM newsletters ORDER BY sent_at DESC LIMIT 50').all();
        res.json({ newsletters });
    } catch (error) {
        console.error('Error fetching newsletters:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Send newsletter
app.post('/api/admin/send-newsletter', authMiddleware, async (req, res) => {
    const { subject, content } = req.body;

    if (!subject || !content) {
        return res.status(400).json({ error: 'Subject and content are required' });
    }

    try {
        const subscribers = db.prepare('SELECT email FROM subscribers WHERE status = ?').all('active');

        if (subscribers.length === 0) {
            return res.status(400).json({ error: 'No active subscribers' });
        }

        const emails = subscribers.map(s => s.email);
        let successCount = 0;
        let failCount = 0;

        // Send emails in batches
        const batchSize = 50;
        for (let i = 0; i < emails.length; i += batchSize) {
            const batch = emails.slice(i, i + batchSize);

            try {
                const { error } = await resend.emails.send({
                    from: 'NEXUS <onboarding@resend.dev>',
                    to: batch,
                    subject: subject,
                    html: getNewsletterHTML(content, subject),
                });

                if (error) {
                    console.error('Batch send error:', error);
                    failCount += batch.length;
                } else {
                    successCount += batch.length;
                }
            } catch (batchError) {
                console.error('Batch error:', batchError);
                failCount += batch.length;
            }
        }

        // Save to newsletter history
        db.prepare('INSERT INTO newsletters (subject, content, recipients_count) VALUES (?, ?, ?)')
            .run(subject, content, successCount);

        res.json({
            success: true,
            sent: successCount,
            failed: failCount,
            total: emails.length
        });

    } catch (error) {
        console.error('Newsletter send error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete subscriber
app.delete('/api/admin/subscribers/:email', authMiddleware, (req, res) => {
    try {
        const { email } = req.params;
        db.prepare('UPDATE subscribers SET status = ? WHERE email = ?').run('unsubscribed', email);
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting subscriber:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    const count = db.prepare('SELECT COUNT(*) as count FROM subscribers WHERE status = ?').get('active');
    res.json({
        status: 'ok',
        subscribers: count.count,
        database: 'connected'
    });
});

// Helper functions
function getWelcomeEmailHTML(email) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background-color: #0a0a0a;
          color: #f5f5f5;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #131313;
        }
        .header {
          padding: 40px 30px;
          border-bottom: 2px solid #00ff88;
          background-color: #0a0a0a;
        }
        .logo {
          display: inline-block;
          width: 40px;
          height: 40px;
          border: 2px solid #00ff88;
          position: relative;
          margin-bottom: 20px;
        }
        .logo-inner {
          position: absolute;
          top: 4px;
          left: 4px;
          right: 4px;
          bottom: 4px;
          background-color: rgba(0, 255, 136, 0.2);
        }
        .brand {
          font-size: 24px;
          font-weight: bold;
          color: #00ff88;
          font-family: 'Courier New', monospace;
          margin-left: 10px;
          vertical-align: middle;
        }
        .content {
          padding: 40px 30px;
        }
        h1 {
          font-size: 32px;
          margin: 0 0 20px 0;
          color: #ffffff;
          font-weight: 700;
        }
        .accent {
          color: #00ff88;
        }
        p {
          line-height: 1.8;
          margin: 0 0 20px 0;
          color: #c0c0c0;
          font-size: 16px;
        }
        .cta-button {
          display: inline-block;
          padding: 16px 40px;
          background-color: #00ff88;
          color: #0a0a0a;
          text-decoration: none;
          font-weight: bold;
          font-family: 'Courier New', monospace;
          margin: 20px 0;
          border: none;
        }
        .footer {
          padding: 30px;
          border-top: 1px solid rgba(0, 255, 136, 0.1);
          text-align: center;
          font-size: 12px;
          color: #666;
          font-family: 'Courier New', monospace;
        }
        .grid-bg {
          background-image: 
            linear-gradient(rgba(0, 255, 136, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 136, 0.05) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">
            <div class="logo-inner"></div>
          </div>
          <span class="brand">NEXUS</span>
        </div>
        
        <div class="content grid-bg">
          <h1>Welcome to the <span class="accent">Future</span></h1>
          
          <p>Hey there, Digital Pioneer!</p>
          
          <p>
            Thank you for joining <strong>NEXUS</strong> - where innovation meets execution. 
            You're now part of an exclusive community of 10,000+ innovators shaping tomorrow's technology today.
          </p>
          
          <p>You'll be the first to know about:</p>
          <ul style="color: #a0a0a0; line-height: 1.8;">
            <li>Exclusive product launches and early access</li>
            <li>Industry insights and breakthrough tech trends</li>
            <li>Special community events and opportunities</li>
            <li>Behind-the-scenes development updates</li>
          </ul>
          
          <center>
            <a href="http://localhost:5173" class="cta-button">EXPLORE NEXUS</a>
          </center>
          
          <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(0, 255, 136, 0.1);">
            <span class="accent">&gt;</span> Stay connected. The future is now.
          </p>
        </div>
        
        <div class="footer">
          © 2026 NEXUS. All rights reserved.<br>
          You're receiving this email because you subscribed to our newsletter.
        </div>
      </div>
    </body>
    </html>
  `;
}

function getNewsletterHTML(content, subject) {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body {
          margin: 0;
          padding: 0;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background-color: #0a0a0a;
          color: #f5f5f5;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #131313;
        }
        .header {
          padding: 40px 30px;
          border-bottom: 2px solid #00ff88;
          background-color: #0a0a0a;
        }
        .brand {
          font-size: 24px;
          font-weight: bold;
          color: #00ff88;
          font-family: 'Courier New', monospace;
        }
        .content {
          padding: 40px 30px;
          line-height: 1.8;
          color: #c0c0c0;
        }
        .footer {
          padding: 30px;
          border-top: 1px solid rgba(0, 255, 136, 0.1);
          text-align: center;
          font-size: 12px;
          color: #666;
          font-family: 'Courier New', monospace;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <span class="brand">NEXUS</span>
        </div>
        <div class="content">
          ${content}
        </div>
        <div class="footer">
          © 2026 NEXUS. All rights reserved.<br>
          <a href="#" style="color: #00ff88;">Unsubscribe</a>
        </div>
      </div>
    </body>
    </html>
  `;
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`✓ API server running on http://localhost:${PORT}`);
    const hasApiKey = process.env.RESEND_API_KEY && process.env.RESEND_API_KEY.trim() !== '';
    console.log(`✓ Resend configured: ${hasApiKey ? 'Yes' : 'No (add RESEND_API_KEY to .env)'}`);
    console.log(`✓ Database: nexus.db`);
    console.log(`✓ Admin login: username=suraj, password=nexus2026`);
});
