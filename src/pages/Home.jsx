import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {

    return (
        <div style={{ overflow: 'hidden' }}>
            {/* Hero Section */}
            <section className="hero" style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4rem 2rem 2rem',
                textAlign: 'center',
                position: 'relative'
            }}>
                {/* Floating elements */}
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    right: '5%',
                    width: '150px',
                    height: '150px',
                    background: 'var(--primary-gradient)',
                    borderRadius: '50%',
                    opacity: 0.1,
                    filter: 'blur(60px)',
                    animation: 'float 6s ease-in-out infinite'
                }}></div>
                <div style={{
                    position: 'absolute',
                    bottom: '20%',
                    left: '5%',
                    width: '200px',
                    height: '200px',
                    background: 'var(--accent-gradient)',
                    borderRadius: '50%',
                    opacity: 0.1,
                    filter: 'blur(80px)',
                    animation: 'float 8s ease-in-out infinite reverse'
                }}></div>

                <div className="hero-content container" style={{ maxWidth: '1400px', width: '100%', position: 'relative', zIndex: 1 }}>


                    <div className="logo-container" style={{ marginBottom: '2rem' }}>
                        <div className="logo-icon" style={{
                            fontSize: '5rem',
                            background: 'var(--primary-gradient)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: '1rem',
                            animation: 'float 3s ease-in-out infinite'
                        }}>
                            <i className="fas fa-calculator"></i>
                        </div>
                        <h1 className="logo-text" style={{
                            fontSize: '4rem',
                            fontWeight: '900',
                            marginBottom: '0.5rem',
                            background: 'var(--primary-gradient)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            animation: 'fadeIn 0.8s ease-out'
                        }}>TaxCalc Pro</h1>
                    </div>

                    <p className="tagline" style={{
                        fontSize: '1.75rem',
                        fontWeight: '700',
                        color: 'var(--text-primary)',
                        marginBottom: '1rem',
                        animation: 'slideUp 0.8s ease-out'
                    }}>
                        India's Most Advanced Tax Calculator 🚀
                    </p>

                    <p className="text-secondary" style={{
                        fontSize: '1.25rem',
                        maxWidth: '750px',
                        margin: '0 auto 3rem',
                        lineHeight: '1.8',
                        animation: 'slideUp 1s ease-out'
                    }}>
                        Calculate your taxes in seconds with our smart AI-powered calculator.
                        Compare regimes, maximize savings, and make informed financial decisions.
                    </p>

                    <div className="cta-buttons" style={{
                        display: 'flex',
                        gap: '1rem',
                        justifyContent: 'center',
                        flexWrap: 'wrap',
                        marginBottom: '4rem',
                        animation: 'slideUp 1.2s ease-out'
                    }}>
                        <Link to="/dashboard" className="btn btn-primary btn-lg" style={{
                            fontSize: '1.2rem',
                            padding: '1.5rem 3rem'
                        }}>
                            <i className="fas fa-rocket btn-icon"></i>
                            Start Calculating Now
                        </Link>
                        <Link to="/hra-calculator" className="btn btn-outline btn-lg" style={{
                            fontSize: '1.2rem',
                            padding: '1.5rem 3rem'
                        }}>
                            <i className="fas fa-home btn-icon"></i>
                            HRA Calculator
                        </Link>
                    </div>


                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '5rem 2rem', background: 'var(--bg-secondary)' }}>
                <div className="container" style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '1rem',
                        background: 'var(--primary-gradient)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>Powerful Features</h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem' }}>
                        Everything you need for accurate tax calculation and smart financial planning
                    </p>

                    <div className="features-grid" style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                        gap: '2rem',
                        marginBottom: '3rem'
                    }}>
                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-balance-scale"
                                    style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Dual Regime Support</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                Compare Old vs New tax regimes side-by-side. Smart recommendations help you choose the best option for maximum savings
                            </p>
                        </div>

                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-building"
                                    style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>HRA Calculator</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                Calculate House Rent Allowance exemption with detailed breakdown, optimization tips, and metro city support
                            </p>
                        </div>

                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-lightbulb"
                                    style={{ background: 'var(--warning-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Smart Tax Tips</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                Get AI-powered personalized suggestions to minimize tax liability and maximize all available deductions
                            </p>
                        </div>

                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-chart-pie"
                                    style={{ background: 'var(--success-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Visual Analytics</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                Interactive charts and graphs showing slab-wise breakdown, deductions, cess, and effective tax rate
                            </p>
                        </div>

                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-download"
                                    style={{ background: 'var(--info-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Export & Share</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                Download as PDF, Excel, or CSV. Print-ready reports perfect for tax filing and financial planning
                            </p>
                        </div>

                        <div className="feature-card glass-card hover-lift" style={{ textAlign: 'center', padding: '2.5rem' }}>
                            <div className="feature-icon" style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>
                                <i className="fas fa-lock"
                                    style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>100% Private</h3>
                            <p style={{ color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                                All calculations happen locally in your browser. Your financial data never leaves your device
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section style={{ padding: '5rem 2rem', background: 'var(--bg-secondary)' }}>
                <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <h2 style={{
                        fontSize: '3rem',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        background: 'var(--success-gradient)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>Old vs New Tax Regime</h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', textAlign: 'center' }}>
                        Choose the regime that saves you the most money
                    </p>

                    <div className="glass-card" style={{ padding: '2rem', overflow: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--surface-glass-border)' }}>
                                    <th style={{ padding: '1.5rem', textAlign: 'left', fontSize: '1.1rem' }}>Feature</th>
                                    <th style={{ padding: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>
                                        <span style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '700' }}>
                                            Old Regime
                                        </span>
                                    </th>
                                    <th style={{ padding: '1.5rem', textAlign: 'center', fontSize: '1.1rem' }}>
                                        <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: '700' }}>
                                            New Regime
                                        </span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid var(--surface-glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}>Tax Slabs</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>4 slabs</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>6 slabs</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--surface-glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}>Section 80C Deductions</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}><span style={{ color: 'var(--success)' }}>✓ Available</span></td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}><span style={{ color: 'var(--error)' }}>✗ Not Available</span></td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--surface-glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}>HRA Exemption</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}><span style={{ color: 'var(--success)' }}>✓ Available</span></td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}><span style={{ color: 'var(--error)' }}>✗ Not Available</span></td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid var(--surface-glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}>Standard Deduction</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>₹50,000</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>₹50,000</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '1.25rem' }}>Best For</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>High deductions</td>
                                    <td style={{ padding: '1.25rem', textAlign: 'center' }}>Lower income</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Add keyframes for animations */}
            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Home;
