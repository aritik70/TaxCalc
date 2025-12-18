import React, { useState } from 'react';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
    };

    return (
        <div className="container container-sm fade-in" style={{ padding: '6rem 2rem' }}>
            <div className="text-center mb-5">
                <i className="fas fa-paper-plane" style={{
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
                }}>Get in Touch</h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                    Have questions? We're here to help you navigate your taxes.
                </p>
            </div>

            {submitted ? (
                <div className="glass-card text-center" style={{ padding: '5rem 2rem', borderRadius: 'var(--radius-xl)' }}>
                    <div className="icon-xl mb-4" style={{
                        fontSize: '4rem',
                        background: 'var(--success-gradient)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        <i className="fas fa-check-circle"></i>
                    </div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Message Sent Successfully!</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                        Thank you for reaching out. Our team will review your message and get back to you shortly.
                    </p>
                    <button className="btn btn-primary btn-lg" onClick={() => setSubmitted(false)}>
                        <i className="fas fa-arrow-left mr-2" style={{ marginRight: '0.5rem' }}></i>
                        Send Another Message
                    </button>
                </div>
            ) : (
                <div className="glass-card" style={{ padding: '4rem', borderRadius: 'var(--radius-xl)' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group mb-4">
                            <label className="form-label" style={{ fontWeight: '600', marginBottom: '0.75rem', display: 'block' }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <i className="fas fa-user" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}></i>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    placeholder="Enter your name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                        </div>
                        <div className="form-group mb-4">
                            <label className="form-label" style={{ fontWeight: '600', marginBottom: '0.75rem', display: 'block' }}>Email Address</label>
                            <div style={{ position: 'relative' }}>
                                <i className="fas fa-envelope" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}></i>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    placeholder="Enter your email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                        </div>
                        <div className="form-group mb-4">
                            <label className="form-label" style={{ fontWeight: '600', marginBottom: '0.75rem', display: 'block' }}>Subject</label>
                            <div style={{ position: 'relative' }}>
                                <i className="fas fa-heading" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}></i>
                                <input
                                    type="text"
                                    name="subject"
                                    className="form-input"
                                    placeholder="What is this regarding?"
                                    required
                                    value={formData.subject}
                                    onChange={handleChange}
                                    style={{ paddingLeft: '3rem' }}
                                />
                            </div>
                        </div>
                        <div className="form-group mb-5">
                            <label className="form-label" style={{ fontWeight: '600', marginBottom: '0.75rem', display: 'block' }}>Message</label>
                            <textarea
                                name="message"
                                className="form-input"
                                rows="5"
                                placeholder="Write your message here..."
                                required
                                value={formData.message}
                                onChange={handleChange}
                                style={{ resize: 'vertical', minHeight: '150px' }}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-full btn-lg" style={{ padding: '1.25rem' }}>
                            <i className="fas fa-paper-plane mr-2" style={{ marginRight: '0.75rem' }}></i>
                            Send Message
                        </button>
                    </form>

                    <div className="contact-info mt-5 pt-5" style={{ borderTop: '1px solid var(--surface-glass-border)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                        <div className="info-item">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                    <i className="fas fa-envelope-open"></i>
                                </div>
                                <h4 style={{ margin: 0, fontSize: '1.2rem' }}>Email Us</h4>
                            </div>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>support@taxcalcpro.com</p>
                        </div>
                        <div className="info-item">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                                    <i className="fas fa-map-marker-alt"></i>
                                </div>
                                <h4 style={{ margin: 0, fontSize: '1.2rem' }}>Our Office</h4>
                            </div>
                            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Mumbai, India</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ContactUs;
