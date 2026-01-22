import { Link } from 'react-router-dom';

function Terms() {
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
                    Terms of Service
                </h1>

                <p className="text-gray-400 font-mono text-sm mb-12">
                    Last updated: January 22, 2026
                </p>

                <div className="space-y-8 text-white">
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">1. Acceptance of Terms</h2>
                        <p className="leading-relaxed text-gray-300">
                            By accessing and using NEXUS services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these terms, please do not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">2. Use of Service</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            Our newsletter service is provided free of charge. By subscribing, you agree to:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300">
                            <li>Provide accurate and current email information</li>
                            <li>Receive periodic emails from NEXUS</li>
                            <li>Use the service for lawful purposes only</li>
                            <li>Not abuse or spam our communication channels</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">3. Intellectual Property</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            All content provided through our newsletter and website, including text, graphics, logos, and software, is the property of NEXUS and is protected by copyright and intellectual property laws.
                        </p>
                        <p className="leading-relaxed text-gray-300">
                            You may not reproduce, distribute, or create derivative works from our content without express written permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">4. User Responsibilities</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            As a subscriber, you agree to:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4 text-gray-300">
                            <li>Keep your account information secure</li>
                            <li>Notify us immediately of any unauthorized use</li>
                            <li>Not attempt to gain unauthorized access to our systems</li>
                            <li>Respect other users and our community guidelines</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">5. Disclaimer of Warranties</h2>
                        <p className="leading-relaxed text-gray-300">
                            Our service is provided "as is" without warranties of any kind, either express or implied. We do not guarantee that the service will be uninterrupted, secure, or error-free.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">6. Limitation of Liability</h2>
                        <p className="leading-relaxed text-gray-300">
                            NEXUS shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">7. Termination</h2>
                        <p className="mb-4 leading-relaxed text-gray-300">
                            We reserve the right to terminate or suspend your subscription at any time, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties.
                        </p>
                        <p className="leading-relaxed text-gray-300">
                            You may terminate your subscription at any time by unsubscribing via the link in any email we send you.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">8. Changes to Terms</h2>
                        <p className="leading-relaxed text-gray-300">
                            We may modify these terms at any time. Continued use of our service after such changes constitutes acceptance of the new terms. Material changes will be communicated to subscribers via email.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">9. Governing Law</h2>
                        <p className="leading-relaxed text-gray-300">
                            These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which NEXUS operates, without regard to its conflict of law provisions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-white font-mono">10. Contact Information</h2>
                        <p className="leading-relaxed text-gray-300">
                            For questions about these Terms of Service, please contact us at{' '}
                            <a href="mailto:legal@nexus.com" className="text-cyber-accent hover:underline">legal@nexus.com</a>
                        </p>
                    </section>
                </div>

                <div className="mt-16 p-6 border border-cyber-accent/20 bg-cyber-dark/50">
                    <p className="text-gray-300 text-sm leading-relaxed">
                        <span className="text-cyber-accent font-mono">{'> '}</span>
                        By using NEXUS, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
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

export default Terms;
