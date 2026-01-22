import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

function Dashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [subscribers, setSubscribers] = useState([]);
    const [newsletters, setNewsletters] = useState([]);
    const [activeTab, setActiveTab] = useState('subscribers');
    const [newsletterSubject, setNewsletterSubject] = useState('');
    const [newsletterContent, setNewsletterContent] = useState('');
    const [sendStatus, setSendStatus] = useState('');
    const [stats, setStats] = useState({ total: 0, sent: 0 });

    const navigate = useNavigate();
    const dashboardRef = useRef(null);
    const loginFormRef = useRef(null);

    useEffect(() => {
        checkAuth();
    }, []);

    useEffect(() => {
        if (isAuthenticated) {
            fetchData();
            animateDashboard();
        }
    }, [isAuthenticated, activeTab]);

    const checkAuth = async () => {
        try {
            const response = await fetch('/api/admin/me', {
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                setIsAuthenticated(true);
            }
        } catch (error) {
            console.error('Auth check error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchData = async () => {
        try {
            const [subsRes, newsRes] = await Promise.all([
                fetch('/api/admin/subscribers', { credentials: 'include' }),
                fetch('/api/admin/newsletters', { credentials: 'include' })
            ]);

            if (subsRes.ok) {
                const subsData = await subsRes.json();
                setSubscribers(subsData.subscribers);
                setStats(prev => ({ ...prev, total: subsData.count }));
            }

            if (newsRes.ok) {
                const newsData = await newsRes.json();
                setNewsletters(newsData.newsletters);
            }
        } catch (error) {
            console.error('Fetch error:', error);
        }
    };

    const animateDashboard = () => {
        if (dashboardRef.current) {
            gsap.from('.dash-item', {
                opacity: 0,
                y: 30,
                stagger: 0.1,
                duration: 0.6,
                ease: 'power3.out'
            });
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        gsap.to(loginFormRef.current, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });

        try {
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });

            if (response.ok) {
                setIsAuthenticated(true);
                gsap.to(loginFormRef.current, {
                    scale: 1.05,
                    duration: 0.2,
                    yoyo: true,
                    repeat: 1
                });
            } else {
                gsap.to(loginFormRef.current, {
                    x: [-10, 10, -10, 10, 0],
                    duration: 0.4
                });
                alert('Invalid credentials');
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Login failed');
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/admin/logout', {
                method: 'POST',
                credentials: 'include'
            });
            setIsAuthenticated(false);
            navigate('/');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const handleSendNewsletter = async (e) => {
        e.preventDefault();
        setSendStatus('sending');

        try {
            const response = await fetch('/api/admin/send-newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    subject: newsletterSubject,
                    content: newsletterContent
                })
            });

            if (response.ok) {
                const data = await response.json();
                setSendStatus('success');
                setNewsletterSubject('');
                setNewsletterContent('');
                alert(`Newsletter sent to ${data.sent} subscribers!`);
                fetchData();
            } else {
                setSendStatus('error');
                alert('Failed to send newsletter');
            }
        } catch (error) {
            console.error('Send error:', error);
            setSendStatus('error');
            alert('Failed to send newsletter');
        }
    };

    const handleDeleteSubscriber = async (email) => {
        if (!confirm(`Remove ${email} from subscribers?`)) return;

        try {
            const response = await fetch(`/api/admin/subscribers/${encodeURIComponent(email)}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            if (response.ok) {
                fetchData();
            }
        } catch (error) {
            console.error('Delete error:', error);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-cyber-black flex items-center justify-center">
                <div className="text-cyber-accent font-mono text-xl animate-pulse">Loading...</div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-cyber-black flex items-center justify-center px-6">
                <div className="absolute inset-0 grid-pattern opacity-10"></div>

                <div ref={loginFormRef} className="relative z-10 max-w-md w-full">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 border-2 border-cyber-accent mx-auto mb-4 relative">
                            <div className="absolute inset-1 bg-cyber-accent/20"></div>
                        </div>
                        <h1 className="text-3xl font-bold font-mono text-cyber-accent mb-2">NEXUS ADMIN</h1>
                        <p className="text-cyber-white/60 font-mono text-sm">Dashboard Access</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-cyber-white/80 font-mono text-sm mb-2">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 bg-cyber-gray border border-cyber-accent/30 text-cyber-white focus:outline-none focus:border-cyber-accent font-mono"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-cyber-white/80 font-mono text-sm mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-cyber-gray border border-cyber-accent/30 text-cyber-white focus:outline-none focus:border-cyber-accent font-mono"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-4 bg-cyber-accent text-cyber-black font-bold font-mono hover:bg-cyber-blue transition-all"
                        >
                            ACCESS DASHBOARD
                        </button>
                    </form>

                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 w-full px-6 py-3 border border-cyber-accent/30 text-cyber-white/60 hover:text-cyber-accent hover:border-cyber-accent font-mono text-sm transition-all"
                    >
                        ← Back to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div ref={dashboardRef} className="min-h-screen bg-cyber-black text-cyber-white">
            <div className="absolute inset-0 grid-pattern opacity-10"></div>

            {/* Header */}
            <header className="relative z-10 border-b border-cyber-accent/20 bg-cyber-dark/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 border-2 border-cyber-accent relative">
                            <div className="absolute inset-1 bg-cyber-accent/20"></div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold font-mono text-cyber-accent">NEXUS ADMIN</h1>
                            <p className="text-xs text-cyber-white/60 font-mono">Newsletter Management</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => navigate('/')}
                            className="px-4 py-2 border border-cyber-accent/30 text-cyber-white/80 hover:text-cyber-accent hover:border-cyber-accent font-mono text-sm transition-all"
                        >
                            View Site
                        </button>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 bg-cyber-accent text-cyber-black font-mono text-sm hover:bg-cyber-blue transition-all"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Stats */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="dash-item p-6 border border-cyber-accent/30 bg-cyber-dark/50">
                        <div className="text-3xl font-bold text-cyber-accent font-mono mb-2">{subscribers.length}</div>
                        <div className="text-sm text-cyber-white/60 font-mono">Total Subscribers</div>
                    </div>
                    <div className="dash-item p-6 border border-cyber-blue/30 bg-cyber-dark/50">
                        <div className="text-3xl font-bold text-cyber-blue font-mono mb-2">{newsletters.length}</div>
                        <div className="text-sm text-cyber-white/60 font-mono">Newsletters Sent</div>
                    </div>
                    <div className="dash-item p-6 border border-cyber-purple/30 bg-cyber-dark/50">
                        <div className="text-3xl font-bold text-cyber-purple font-mono mb-2">
                            {subscribers.length > 0 ? ((newsletters.length / subscribers.length) * 100).toFixed(1) : 0}%
                        </div>
                        <div className="text-sm text-cyber-white/60 font-mono">Engagement Rate</div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="dash-item mb-6 flex space-x-4 border-b border-cyber-accent/20">
                    <button
                        onClick={() => setActiveTab('subscribers')}
                        className={`px-6 py-3 font-mono text-sm transition-all ${activeTab === 'subscribers'
                            ? 'text-cyber-accent border-b-2 border-cyber-accent'
                            : 'text-cyber-white/60 hover:text-cyber-white'
                            }`}
                    >
                        Subscribers
                    </button>
                    <button
                        onClick={() => setActiveTab('compose')}
                        className={`px-6 py-3 font-mono text-sm transition-all ${activeTab === 'compose'
                            ? 'text-cyber-accent border-b-2 border-cyber-accent'
                            : 'text-cyber-white/60 hover:text-cyber-white'
                            }`}
                    >
                        Compose Newsletter
                    </button>
                    <button
                        onClick={() => setActiveTab('history')}
                        className={`px-6 py-3 font-mono text-sm transition-all ${activeTab === 'history'
                            ? 'text-cyber-accent border-b-2 border-cyber-accent'
                            : 'text-cyber-white/60 hover:text-cyber-white'
                            }`}
                    >
                        History
                    </button>
                </div>

                {/* Content */}
                {activeTab === 'subscribers' && (
                    <div className="dash-item">
                        <div className="bg-cyber-dark/50 border border-cyber-accent/20 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-cyber-gray border-b border-cyber-accent/20">
                                        <tr>
                                            <th className="px-6 py-4 text-left font-mono text-sm text-cyber-accent">Email</th>
                                            <th className="px-6 py-4 text-left font-mono text-sm text-cyber-accent">Subscribed</th>
                                            <th className="px-6 py-4 text-left font-mono text-sm text-cyber-accent">Status</th>
                                            <th className="px-6 py-4 text-right font-mono text-sm text-cyber-accent">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {subscribers.map((sub, index) => (
                                            <tr key={sub.id} className="border-b border-cyber-accent/10 hover:bg-cyber-gray/30 transition-colors">
                                                <td className="px-6 py-4 font-mono text-sm">{sub.email}</td>
                                                <td className="px-6 py-4 font-mono text-sm text-cyber-white/60">{formatDate(sub.subscribed_at)}</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-3 py-1 bg-cyber-accent/20 text-cyber-accent font-mono text-xs">
                                                        {sub.status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => handleDeleteSubscriber(sub.email)}
                                                        className="px-4 py-2 border border-red-400/30 text-red-400 hover:bg-red-400/10 font-mono text-xs transition-all"
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'compose' && (
                    <div className="dash-item">
                        <form onSubmit={handleSendNewsletter} className="bg-cyber-dark/50 border border-cyber-accent/20 p-8">
                            <div className="mb-6">
                                <label className="block text-cyber-white font-mono text-sm mb-3">Subject Line</label>
                                <input
                                    type="text"
                                    value={newsletterSubject}
                                    onChange={(e) => setNewsletterSubject(e.target.value)}
                                    placeholder="Enter newsletter subject..."
                                    className="w-full px-4 py-3 bg-cyber-gray border border-cyber-accent/30 text-cyber-white placeholder-cyber-white/40 focus:outline-none focus:border-cyber-accent font-mono"
                                    required
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-cyber-white font-mono text-sm mb-3">Content (HTML supported)</label>
                                <textarea
                                    value={newsletterContent}
                                    onChange={(e) => setNewsletterContent(e.target.value)}
                                    placeholder="Enter your newsletter content here... You can use HTML formatting."
                                    rows={15}
                                    className="w-full px-4 py-3 bg-cyber-gray border border-cyber-accent/30 text-cyber-white placeholder-cyber-white/40 focus:outline-none focus:border-cyber-accent font-mono text-sm resize-y"
                                    required
                                />
                                <p className="mt-2 text-cyber-white/40 text-xs font-mono">
                                    Tip: Use HTML tags like &lt;h2&gt;, &lt;p&gt;, &lt;strong&gt;, &lt;a&gt; for formatting
                                </p>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="text-cyber-white/60 font-mono text-sm">
                                    Will be sent to <span className="text-cyber-accent font-bold">{subscribers.length}</span> subscribers
                                </div>
                                <button
                                    type="submit"
                                    disabled={sendStatus === 'sending'}
                                    className="px-8 py-4 bg-cyber-accent text-cyber-black font-bold font-mono hover:bg-cyber-blue transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {sendStatus === 'sending' ? 'SENDING...' : 'SEND NEWSLETTER'}
                                </button>
                            </div>

                            {sendStatus === 'success' && (
                                <div className="mt-4 p-4 border border-cyber-accent bg-cyber-accent/10 text-cyber-accent font-mono text-sm">
                                    ✓ Newsletter sent successfully!
                                </div>
                            )}
                            {sendStatus === 'error' && (
                                <div className="mt-4 p-4 border border-red-400 bg-red-400/10 text-red-400 font-mono text-sm">
                                    ✗ Failed to send newsletter. Please try again.
                                </div>
                            )}
                        </form>
                    </div>
                )}

                {activeTab === 'history' && (
                    <div className="dash-item">
                        <div className="bg-cyber-dark/50 border border-cyber-accent/20 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-cyber-gray border-b border-cyber-accent/20">
                                        <tr>
                                            <th className="px-6 py-4 text-left font-mono text-sm text-cyber-accent">Subject</th>
                                            <th className="px-6 py-4 text-left font-mono text-sm text-cyber-accent">Sent Date</th>
                                            <th className="px-6 py-4 text-right font-mono text-sm text-cyber-accent">Recipients</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {newsletters.map((news) => (
                                            <tr key={news.id} className="border-b border-cyber-accent/10 hover:bg-cyber-gray/30 transition-colors">
                                                <td className="px-6 py-4 font-mono text-sm">{news.subject}</td>
                                                <td className="px-6 py-4 font-mono text-sm text-cyber-white/60">{formatDate(news.sent_at)}</td>
                                                <td className="px-6 py-4 text-right font-mono text-sm text-cyber-accent">{news.recipients_count}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
