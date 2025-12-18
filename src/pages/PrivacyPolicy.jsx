import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="container container-sm fade-in" style={{ padding: '6rem 2rem' }}>
            <div className="text-center mb-5">
                <i className="fas fa-user-shield" style={{
                    fontSize: '3.5rem',
                    background: 'var(--primary-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1.5rem',
                    display: 'block'
                }}></i>
                <h1 style={{
                    background: 'var(--primary-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontWeight: '800',
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    textAlign: 'center'
                }}>Privacy Policy</h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                    Your privacy and data security are our top priorities.
                </p>
            </div>

            <div className="glass-card" style={{ padding: '3.5rem', borderRadius: 'var(--radius-xl)' }}>
                <section className="mb-5">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                        <i className="fas fa-database" style={{ color: 'var(--primary)', opacity: 0.8 }}></i>
                        1. Data Collection
                    </h3>
                    <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>TaxCalc Pro is designed to be a privacy-first application. We do NOT store any of your personal financial data on our servers. All calculations are performed locally in your browser.</p>
                </section>

                <section className="mb-5">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                        <i className="fas fa-hdd" style={{ color: 'var(--accent)', opacity: 0.8 }}></i>
                        2. Local Storage
                    </h3>
                    <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>We use local storage on your device to save your preferences (like dark mode) and to temporarily store calculation data if you choose to save it. This data never leaves your device unless you explicitly export it.</p>
                </section>

                <section className="mb-5">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                        <i className="fas fa-cookie-bite" style={{ color: 'var(--warning)', opacity: 0.8 }}></i>
                        3. Cookies
                    </h3>
                    <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>We may use minimal cookies for analytical purposes to understand how our users interact with the app. This information is anonymous and does not include any of your financial data.</p>
                </section>

                <section className="mb-5">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                        <i className="fas fa-project-diagram" style={{ color: 'var(--info)', opacity: 0.8 }}></i>
                        4. Third-Party Services
                    </h3>
                    <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>We may use third-party libraries (like Google Fonts or Chart.js) for enhancing the application's look and functionality. These services have their own privacy policies.</p>
                </section>

                <section>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                        <i className="fas fa-sync-alt" style={{ color: 'var(--success)', opacity: 0.8 }}></i>
                        5. Policy Updates
                    </h3>
                    <p style={{ lineHeight: '1.8', fontSize: '1.05rem' }}>We may update this policy periodically. We recommend checking this page for any changes to our privacy practices.</p>
                </section>

                <div className="mt-5 pt-4 text-center" style={{ borderTop: '1px solid var(--surface-glass-border)' }}>
                    <p style={{ fontStyle: 'italic', fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>Last Updated: December 2024</p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
