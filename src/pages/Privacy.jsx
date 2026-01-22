import { Link } from 'react-router-dom';

function Privacy() {
    return (
        <div className="min-h-screen bg-cyber-black text-white">
            {/* Navigation */}
            <nav className="relative z-10 px-6 py-6 md:px-12 md:py-8 border-b border-cyber-accent/10">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-10 h-10 border-2 border-cyber-accent relative transition-transform group-hover:scale-110">
                            <div className="absolute inset-1 bg-cyber-accent/20"></div>
                        </div>
                        <span className="text-xl md:text-2xl font-bold font-mono text-cyber-accent">NEXUS</span>
                    </Link>
                    <Link to="/" className="text-white hover:text-cyber-accent transition-colors font-mono text-sm">
                        ← Back
                    </Link>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-cyber-accent font-mono">
                    Privacy Policy
                </h1>

                <p className="text-gray-400 font-mono text-sm mb-12">
                    Last updated: January 22, 2026
                </p>

                <div className="space-y-8 text-white">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">1. Information We Collect</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            When you subscribe to our newsletter, we collect your email address. This is the only personal information we require and store.
                        </p>
                        <p className="leading-relaxed text-gray-300">
                            We may also collect non-personal information such as your IP address, browser type, and interaction with our emails for analytics purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">2. How We Use Your Information</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            Your email address is used exclusively for:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300">
                            <li>Sending you our newsletter and updates</li>
                            <li>Communicating important product announcements</li>
                            <li>Sending exclusive offers and early access opportunities</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">3. Data Security</h2>
                        <p className="leading-relaxed text-gray-300">
                            We implement industry-standard security measures to protect your personal information. Your data is encrypted both in transit and at rest using enterprise-grade encryption protocols.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">4. Third-Party Services</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            We use Resend as our email service provider. By subscribing, you acknowledge that your email address will be shared with Resend solely for the purpose of delivering our newsletters.
                        </p>
                        <p className="leading-relaxed text-gray-300">
                            We do not sell, trade, or otherwise transfer your personal information to third parties for marketing purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">5. Your Rights</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            You have the right to:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300">
                            <li>Unsubscribe from our newsletter at any time</li>
                            <li>Request a copy of your data we hold</li>
                            <li>Request deletion of your data</li>
                            <li>Update your email preferences</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">6. Cookies</h2>
                        <p className="leading-relaxed text-gray-300">
                            Our website uses minimal cookies for essential functionality only. We do not use tracking cookies or third-party advertising cookies.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">7. Changes to This Policy</h2>
                        <p className="leading-relaxed text-gray-300">
                            We may update this privacy policy from time to time. We will notify subscribers of any material changes via email.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">8. Contact Us</h2>
                        <p className="leading-relaxed text-gray-300">
                            If you have any questions about this privacy policy or our data practices, please contact us at{' '}
                            <a href="mailto:privacy@nexus.com" className="text-cyber-accent hover:underline">privacy@nexus.com</a>
                        </p>
                    </section>
                </div>

                <div className="mt-16 p-6 border border-cyber-accent/20 bg-cyber-dark/50">
                    <p className="text-gray-300 text-sm leading-relaxed">
                        <span className="text-cyber-accent font-mono">{'> '}</span>
                        Your privacy is important to us. We are committed to protecting your personal information and being transparent about our data practices.
                    </p>
                </div>
            </main>

            {/* Footer */}
            <footer className="px-6 py-8 border-t border-cyber-accent/10">
                <div className="max-w-4xl mx-auto text-center">
                    <p className="text-gray-500 font-mono text-xs">
                        © 2026 NEXUS. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default Privacy;
