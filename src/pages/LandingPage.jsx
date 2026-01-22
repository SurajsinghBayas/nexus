import { useState } from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus('');

        try {
            const response = await fetch('/api/subscribe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email }),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('success');
                setEmail('');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Subscription error:', error);
            setStatus('error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-cyber-black">
            {/* Animated Grid Background */}
            <div className="absolute inset-0 grid-pattern opacity-20"></div>

            {/* Decorative geometric shapes - hidden on mobile */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none hidden md:block">
                <div className="absolute top-20 left-10 w-32 h-32 border border-cyber-accent/20 rotate-45 animate-float"></div>
                <div className="absolute top-40 right-20 w-24 h-24 border border-cyber-blue/20 animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute bottom-40 left-1/4 w-40 h-40 border border-cyber-purple/20 rotate-12 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 px-4 sm:px-6 py-4 sm:py-6 md:px-12 md:py-8">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-cyber-accent relative transition-transform group-hover:scale-110">
                            <div className="absolute inset-1 bg-cyber-accent/20"></div>
                        </div>
                        <span className="text-lg sm:text-xl md:text-2xl font-bold font-mono text-cyber-accent">NEXUS</span>
                    </Link>
                    <div className="flex items-center space-x-4 sm:space-x-6">
                        <a href="#about" className="hidden sm:block text-cyber-white/80 hover:text-cyber-accent transition-colors font-mono text-xs sm:text-sm">About</a>
                        <a href="#features" className="hidden sm:block text-cyber-white/80 hover:text-cyber-accent transition-colors font-mono text-xs sm:text-sm">Features</a>
                        <a href="#subscribe" className="px-3 sm:px-6 py-1.5 sm:py-2 border border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-cyber-black transition-all font-mono text-xs sm:text-sm">
                            Subscribe
                        </a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 px-4 sm:px-6 md:px-12 py-12 sm:py-16 md:py-24">
                <div className="max-w-6xl mx-auto">
                    {/* Main Title */}
                    <div className="text-center mb-12 sm:mb-16 md:mb-20">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 md:mb-8 text-cyber-white leading-tight">
                            TECH NEWS<br className="sm:hidden" /> THAT MATTERS
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-cyber-white/70 mb-4 sm:mb-6 max-w-3xl mx-auto font-light px-4">
                            Weekly curated tech newsletter covering AI breakthroughs, hackathons, product launches, and industry insights
                        </p>

                        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-4">
                            <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent font-mono text-xs sm:text-sm">
                                AI Updates
                            </span>
                            <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-cyber-blue/10 border border-cyber-blue/30 text-cyber-blue font-mono text-xs sm:text-sm">
                                Hackathons
                            </span>
                            <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-cyber-purple/10 border border-cyber-purple/30 text-cyber-purple font-mono text-xs sm:text-sm">
                                Web3 News
                            </span>
                            <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-cyber-accent/10 border border-cyber-accent/30 text-cyber-accent font-mono text-xs sm:text-sm">
                                Job Opportunities
                            </span>
                        </div>
                    </div>

                    {/* Email Subscription Form */}
                    <div id="subscribe" className="mb-16 sm:mb-20 md:mb-24">
                        <div className="text-center mb-6 sm:mb-8">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-cyber-white font-mono">
                                Get Weekly Tech News
                            </h2>
                            <p className="text-sm sm:text-base text-cyber-white/60 font-mono">
                                {'> '} Delivered every Wednesday. Free forever.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-cyber-accent/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <div className="relative flex flex-col sm:flex-row gap-3 p-1 bg-cyber-dark border-2 border-cyber-accent/30">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="your@email.com"
                                        required
                                        className="flex-1 px-4 sm:px-6 py-3 sm:py-4 bg-cyber-gray text-cyber-white placeholder-cyber-white/40 focus:outline-none font-mono text-sm"
                                    />
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="px-6 sm:px-8 py-3 sm:py-4 bg-cyber-accent text-cyber-black font-bold font-mono text-sm hover:bg-cyber-blue transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                                    >
                                        {isLoading ? 'SENDING...' : 'SUBSCRIBE FREE'}
                                    </button>
                                </div>
                            </div>

                            {status === 'success' && (
                                <p className="mt-4 text-cyber-accent font-mono text-xs sm:text-sm text-center">✓ Welcome aboard! Check your email for confirmation.</p>
                            )}
                            {status === 'error' && (
                                <p className="mt-4 text-red-400 font-mono text-xs sm:text-sm text-center">✗ Something went wrong. Please try again.</p>
                            )}

                            <p className="mt-4 text-center text-cyber-white/40 text-xs font-mono">
                                Free forever • Unsubscribe anytime • <Link to="/privacy" className="text-cyber-accent hover:underline">Privacy Policy</Link>
                            </p>
                        </form>
                    </div>

                    {/* What is NEXUS Section */}
                    <div id="about" className="mb-16 sm:mb-20 md:mb-24 max-w-4xl mx-auto">
                        <div className="bg-cyber-dark/50 border-2 border-cyber-accent/30 p-6 sm:p-8 md:p-10 backdrop-blur-sm">
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-cyber-accent font-mono">What is NEXUS?</h2>

                            <div className="space-y-4 sm:space-y-6 text-cyber-white/80 leading-relaxed">
                                <p className="text-sm sm:text-base md:text-lg">
                                    <strong className="text-cyber-white">NEXUS</strong> is your weekly tech intelligence briefing. We cut through the noise to deliver what actually matters in the fast-moving world of technology.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
                                    <div className="border-l-2 border-cyber-accent pl-4">
                                        <h3 className="font-bold text-cyber-white mb-2 font-mono text-sm sm:text-base">Real-World News</h3>
                                        <p className="text-xs sm:text-sm text-cyber-white/70">Product launches, funding rounds, acquisitions, and industry shifts you need to know about</p>
                                    </div>

                                    <div className="border-l-2 border-cyber-blue pl-4">
                                        <h3 className="font-bold text-cyber-white mb-2 font-mono text-sm sm:text-base">Opportunities</h3>
                                        <p className="text-xs sm:text-sm text-cyber-white/70">Hackathons, job openings, free courses, and events to advance your tech career</p>
                                    </div>

                                    <div className="border-l-2 border-cyber-purple pl-4">
                                        <h3 className="font-bold text-cyber-white mb-2 font-mono text-sm sm:text-base">Curated Content</h3>
                                        <p className="text-xs sm:text-sm text-cyber-white/70">Hand-picked by tech professionals, delivered every Wednesday to your inbox</p>
                                    </div>

                                    <div className="border-l-2 border-cyber-accent pl-4">
                                        <h3 className="font-bold text-cyber-white mb-2 font-mono text-sm sm:text-base">Zero Spam</h3>
                                        <p className="text-xs sm:text-sm text-cyber-white/70">Just pure value. Unsubscribe anytime with one click. Your inbox stays clean</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    {/* What You'll Get Section */}
                    <div className="mb-16 sm:mb-20 md:mb-24 max-w-5xl mx-auto px-4">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center text-cyber-white font-mono">
                            What You'll Get Every Week
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {[
                                { icon: '🚀', title: 'Product Launches', desc: 'Latest releases from Apple, Google, Meta, Tesla, and emerging startups' },
                                { icon: '🏆', title: 'Hackathons', desc: '$1M+ in prizes. ETHDenver, Google AI, MIT Bitcoin Expo, and more' },
                                { icon: '💰', title: 'Funding News', desc: 'VC rounds, acquisitions, IPOs, and market movements you should know' },
                                { icon: '📱', title: 'Tech Twitter', desc: 'Trending discussions from industry leaders and influential developers' },
                                { icon: '💼', title: 'Job Openings', desc: 'High-paying roles at OpenAI, Stripe, Coinbase, and top tech companies' },
                                { icon: '🎓', title: 'Free Learning', desc: 'Courses, tutorials, and certifications from Google, Harvard, MIT' }
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    className="group relative p-4 sm:p-6 border border-cyber-accent/20 hover:border-cyber-accent/60 transition-all duration-300 bg-cyber-dark/50 backdrop-blur-sm"
                                >
                                    <div className="absolute inset-0 bg-cyber-accent/0 group-hover:bg-cyber-accent/5 transition-colors duration-300"></div>
                                    <div className="relative">
                                        <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">{feature.icon}</div>
                                        <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 text-cyber-white font-mono">{feature.title}</h3>
                                        <p className="text-cyber-white/60 text-xs sm:text-sm leading-relaxed">{feature.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Sample Content Preview */}
                    <div className="mb-16 sm:mb-20 md:mb-24 max-w-4xl mx-auto px-4">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-center text-cyber-white font-mono">
                            This Week's Highlights
                        </h2>

                        <div className="bg-cyber-dark/80 border border-cyber-accent/30 p-4 sm:p-6 md:p-8">
                            <ul className="space-y-3 sm:space-y-4 text-cyber-white/80 text-sm sm:text-base">
                                <li className="flex items-start gap-3">
                                    <span className="text-cyber-accent font-mono shrink-0">▸</span>
                                    <span><strong className="text-cyber-white">Apple Vision Pro 2 announced</strong> - Pre-orders Feb 1st, 30% lighter, enhanced eye tracking</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-cyber-accent font-mono shrink-0">▸</span>
                                    <span><strong className="text-cyber-white">ETHDenver Hackathon</strong> - Feb 28-Mar 3, $1M+ prizes, register by Jan 31st</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-cyber-accent font-mono shrink-0">▸</span>
                                    <span><strong className="text-cyber-white">Anthropic raises $2.5B</strong> - Series D valuation hits $30B, AI development scaling</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-cyber-accent font-mono shrink-0">▸</span>
                                    <span><strong className="text-cyber-white">OpenAI hits $10B ARR</strong> - 500M+ ChatGPT users, GPT-5 release imminent</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-cyber-accent font-mono shrink-0">▸</span>
                                    <span><strong className="text-cyber-white">Free AI courses</strong> - DeepLearning.AI, Harvard CS50, Google Cloud certifications</span>
                                </li>
                            </ul>

                            <div className="mt-6 sm:mt-8 pt-6 border-t border-cyber-accent/20 text-center">
                                <p className="text-cyber-accent font-mono text-xs sm:text-sm mb-4">
                                    + Much more in the full newsletter
                                </p>
                                <a href="#subscribe" className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-cyber-black transition-all font-mono text-xs sm:text-sm font-bold">
                                    GET NEXT EDITION →
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Why Subscribe Section */}
                    <div className="mb-16 sm:mb-20 max-w-4xl mx-auto px-4">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center text-cyber-white font-mono">
                            Why Subscribe to NEXUS?
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                            <div className="p-6 border-l-2 border-cyber-accent bg-cyber-dark/50">
                                <h3 className="text-lg font-bold text-cyber-accent mb-3 font-mono">Save Hours Weekly</h3>
                                <p className="text-sm text-cyber-white/70">Stop scrolling through hundreds of tech news sites. Get everything curated in one weekly email.</p>
                            </div>

                            <div className="p-6 border-l-2 border-cyber-blue bg-cyber-dark/50">
                                <h3 className="text-lg font-bold text-cyber-blue mb-3 font-mono">Never Miss Opportunities</h3>
                                <p className="text-sm text-cyber-white/70">Be the first to know about hackathons with big prizes, job openings at top companies, and free learning resources.</p>
                            </div>

                            <div className="p-6 border-l-2 border-cyber-purple bg-cyber-dark/50">
                                <h3 className="text-lg font-bold text-cyber-purple mb-3 font-mono">Stay Ahead of Trends</h3>
                                <p className="text-sm text-cyber-white/70">Know what's happening in AI, Web3, and emerging tech before it becomes mainstream news.</p>
                            </div>

                            <div className="p-6 border-l-2 border-cyber-accent bg-cyber-dark/50">
                                <h3 className="text-lg font-bold text-cyber-accent mb-3 font-mono">100% Free Forever</h3>
                                <p className="text-sm text-cyber-white/70">No paywalls, no premium tiers. Just valuable tech news delivered to your inbox every week.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 px-4 sm:px-6 py-8 sm:py-12 border-t border-cyber-accent/10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
                        <div>
                            <h4 className="text-cyber-accent font-mono font-bold mb-3 sm:mb-4 text-sm sm:text-base">NEXUS</h4>
                            <p className="text-cyber-white/60 text-xs sm:text-sm leading-relaxed">Weekly tech intelligence for builders, founders, and innovators.</p>
                        </div>
                        <div>
                            <h4 className="text-cyber-white font-mono font-bold mb-3 sm:mb-4 text-xs sm:text-sm">CONTENT</h4>
                            <div className="space-y-2 text-xs sm:text-sm">
                                <a href="#about" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">About</a>
                                <a href="#subscribe" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">Subscribe</a>
                                <a href="/admin/dashboard" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">Dashboard</a>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-cyber-white font-mono font-bold mb-3 sm:mb-4 text-xs sm:text-sm">LEGAL</h4>
                            <div className="space-y-2 text-xs sm:text-sm">
                                <Link to="/privacy" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">Privacy Policy</Link>
                                <Link to="/terms" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">Terms of Service</Link>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-cyber-white font-mono font-bold mb-3 sm:mb-4 text-xs sm:text-sm">CONNECT</h4>
                            <div className="space-y-2 text-xs sm:text-sm">
                                <a href="https://twitter.com" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">Twitter</a>
                                <a href="https://github.com" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">GitHub</a>
                                <a href="https://linkedin.com" className="block text-cyber-white/60 hover:text-cyber-accent transition-colors">LinkedIn</a>
                            </div>
                        </div>
                    </div>
                    <div className="text-center pt-6 sm:pt-8 border-t border-cyber-accent/10">
                        <p className="text-cyber-white/40 font-mono text-xs">
                            © 2026 NEXUS. All rights reserved. Built for the tech community.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default LandingPage;
