# Newsletter HTML Formatting Guide

## Quick Reference for Admin Dashboard

When composing newsletters in the admin dashboard, you can use standard HTML. Here are the most common formats:

## Basic Elements

### Headings
```html
<h2>Main Heading</h2>
<h3>Subheading</h3>
```

### Text Formatting
```html
<p>Regular paragraph text</p>
<strong>Bold text</strong>
<em>Italic text</em>
<u>Underlined text</u>
```

### Links
```html
<a href="https://example.com">Click here</a>
<a href="https://example.com" style="color: #00ff88;">Styled link</a>
```

### Lists
```html
<!-- Bullet List -->
<ul>
  <li>Item one</li>
  <li>Item two</li>
</ul>

<!-- Numbered List -->
<ol>
  <li>First</li>
  <li>Second</li>
</ol>
```

### Spacing
```html
<br>        <!-- Line break -->
<hr>        <!-- Horizontal line -->
```

## Complete Newsletter Template

Copy and paste this template into your newsletter composer:

```html
<h2>🚀 Newsletter Title Here</h2>

<p>Hi there!</p>

<p>Welcome to this week's update from <strong>NEXUS</strong>!</p>

<h3>📢 What's New:</h3>

<ul>
  <li><strong>Feature Update:</strong> Description here</li>
  <li><strong>New Release:</strong> Description here</li>
  <li><strong>Coming Soon:</strong> Description here</li>
</ul>

<p>Learn more about these updates on our <a href="https://yourwebsite.com" style="color: #00ff88;">website</a>!</p>

<hr>

<h3>💡 Quick Tip</h3>

<p>Here's a helpful tip for this week:</p>

<p><em>Your tip content goes here...</em></p>

<br>

<h3>📊 By The Numbers</h3>

<ul>
  <li>10,000+ subscribers</li>
  <li>99% satisfaction rate</li>
  <li>24/7 support</li>
</ul>

<br>

<p><strong>Thank you for being part of our community!</strong></p>

<p>Best regards,<br>
The NEXUS Team</p>
```

## Styled Components

### Call-to-Action Button
```html
<table style="width: 100%;">
  <tr>
    <td style="text-align: center; padding: 20px 0;">
      <a href="https://yourwebsite.com" 
         style="background-color: #00ff88; 
                color: #0a0a0a; 
                padding: 12px 30px; 
                text-decoration: none; 
                font-weight: bold; 
                display: inline-block;">
        TAKE ACTION NOW
      </a>
    </td>
  </tr>
</table>
```

### Highlighted Box
```html
<div style="padding: 20px; 
            border-left: 3px solid #00ff88; 
            background-color: rgba(0, 255, 136, 0.1); 
            margin: 20px 0;">
  <h3 style="margin-top: 0; color: #00ff88;">Important Notice</h3>
  <p>Your highlighted content goes here!</p>
</div>
```

### Image
```html
<img src="https://yourwebsite.com/image.jpg" 
     alt="Description" 
     style="max-width: 100%; height: auto;">
```

## Brand Colors

Use these colors to match your NEXUS brand:

```html
<!-- Cyber Green (Primary) -->
<span style="color: #00ff88;">Green text</span>

<!-- Cyber Blue (Secondary) -->
<span style="color: #00d4ff;">Blue text</span>

<!-- White -->
<span style="color: #ffffff;">White text</span>

<!-- Gray -->
<span style="color: #c0c0c0;">Gray text</span>
```

## Best Practices

1. **Keep it Simple**: Don't overcomplicate the HTML
2. **Test First**: Always send a test email to yourself
3. **Mobile-Friendly**: Use tables for buttons, not just divs
4. **Clear Subject**: Write compelling subject lines
5. **Readable**: Use short paragraphs and bullet points
6. **Call to Action**: Always include a clear CTA

## Common Examples

### Announcement
```html
<h2>🎉 Big News!</h2>
<p>We're excited to announce our <strong>new feature</strong> that will revolutionize your workflow!</p>
<p><a href="https://yourwebsite.com" style="color: #00ff88;">Learn More →</a></p>
```

### Update Summary
```html
<h3>This Week's Updates:</h3>
<ul>
  <li>✅ Bug fixes and improvements</li>
  <li>🚀 Performance optimizations</li>
  <li>🔒 Enhanced security</li>
</ul>
```

### Event Invitation
```html
<h2>You're Invited! 🎊</h2>
<p>Join us for our <strong>exclusive webinar</strong>:</p>
<p>📅 Date: January 30, 2026<br>
⏰ Time: 2:00 PM EST<br>
📍 Location: Online</p>
<p><a href="https://register.com" style="color: #00ff88;">Register Now →</a></p>
```

## Tips

- **Emojis work!** Use them to add personality: 🚀 ✨ 💡 📊 🎉
- **Keep paragraphs short** for better readability
- **Use headings** to organize content
- **Test on mobile** - most people read emails on phones
- **Include unsubscribe link** (automatically added by the system)

## Example: Complete Professional Newsletter

```html
<h2 style="color: #00ff88;">NEXUS Weekly Update - January 22, 2026</h2>

<p>Hello!</p>

<p>Here's what's happening in the world of <strong>NEXUS</strong> this week:</p>

<hr>

<h3>🚀 Product Updates</h3>

<ul>
  <li><strong>New Dashboard:</strong> We've redesigned the admin panel for better usability</li>
  <li><strong>Speed Improvements:</strong> 50% faster page loads across the board</li>
  <li><strong>Mobile App:</strong> Beta testing starts next week!</li>
</ul>

<h3>💡 Tech Tip of the Week</h3>

<div style="padding: 15px; background-color: rgba(0, 255, 136, 0.1); border-left: 3px solid #00ff88;">
  <p><strong>Pro Tip:</strong> Use keyboard shortcuts to navigate faster!</p>
  <p>Press <code>Ctrl+K</code> to open the command palette anywhere in the app.</p>
</div>

<br>

<h3>📊 Community Stats</h3>

<table style="width: 100%; border-collapse: collapse;">
  <tr>
    <td style="padding: 10px; text-align: center;">
      <strong style="font-size: 24px; color: #00ff88;">10,000+</strong><br>
      <span style="color: #999;">Active Users</span>
    </td>
    <td style="padding: 10px; text-align: center;">
      <strong style="font-size: 24px; color: #00d4ff;">99.9%</strong><br>
      <span style="color: #999;">Uptime</span>
    </td>
  </tr>
</table>

<br>

<h3>🎯 What's Next?</h3>

<p>Coming in February 2026:</p>
<ul>
  <li>AI-powered recommendations</li>
  <li>Advanced analytics dashboard</li>
  <li>Team collaboration features</li>
</ul>

<br>

<table style="width: 100%;">
  <tr>
    <td style="text-align: center; padding: 20px 0;">
      <a href="https://yourwebsite.com" 
         style="background-color: #00ff88; 
                color: #0a0a0a; 
                padding: 12px 30px; 
                text-decoration: none; 
                font-weight: bold; 
                display: inline-block;
                border-radius: 4px;">
        EXPLORE NEW FEATURES
      </a>
    </td>
  </tr>
</table>

<br>

<hr>

<p style="color: #999; font-size: 14px;">
  <strong>Thank you for being part of NEXUS!</strong><br>
  Questions? Reply to this email or visit our <a href="https://help.nexus.com" style="color: #00ff88;">help center</a>.
</p>

<p style="color: #999; font-size: 12px;">
  Best regards,<br>
  The NEXUS Team
</p>
```

---

**Remember:** The system automatically wraps your HTML in the NEXUS branded template, so you only need to write the content!
