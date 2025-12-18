import React from 'react';

const FAQ = () => {
    const faqs = [
        {
            question: "What is the difference between Old and New Tax Regime?",
            answer: "The Old Tax Regime allows various deductions like Section 80C, HRA, and LTA but has higher tax rates. The New Tax Regime offers lower tax rates but removes most major deductions and exemptions."
        },
        {
            question: "Which regime should I choose for FY 2024-25?",
            answer: "The New Tax Regime is the default regime for FY 2024-25. Generally, if your total deductions are less than ₹3.75 - 4 Lakhs, the New Regime might be more beneficial. Our calculator helps you compare both side-by-side."
        },
        {
            question: "Is Standard Deduction available in both regimes?",
            answer: "Yes, a Standard Deduction of ₹50,000 (FY 2024-25) is available for salaried individuals in both the Old and New Tax Regimes."
        },
        {
            question: "How is HRA exemption calculated?",
            answer: "HRA exemption is the minimum of: 1. Actual HRA received, 2. Rent paid minus 10% of basic salary, 3. 50% of basic salary (for metro cities) or 40% (for non-metro cities)."
        },
        {
            question: "What are the common deductions under Section 80C?",
            answer: "Common deductions include EPF, PPF, Life Insurance Premium, ELSS, Housing Loan Principal, and Children's Tuition Fees, up to a total limit of ₹1.5 Lakhs per year (available only in Old Regime)."
        }
    ];

    return (
        <div className="container container-sm fade-in" style={{ padding: '6rem 2rem' }}>
            <div className="text-center mb-5">
                <i className="fas fa-question-circle" style={{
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
                }}>Frequently Asked Questions</h1>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
                    Everything you need to know about taxes and our calculator.
                </p>
            </div>

            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <div key={index} className="glass-card mb-4" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
                        <h3 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                            <span style={{
                                minWidth: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                background: 'var(--primary-gradient)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.9rem',
                                fontWeight: 'bold'
                            }}>{index + 1}</span>
                            {faq.question}
                        </h3>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '1.05rem', paddingLeft: '3rem' }}>
                            {faq.answer}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FAQ;
