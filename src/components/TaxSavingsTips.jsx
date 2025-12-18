import React from 'react';
import { formatCurrency } from '../utils/formatters';

const TaxSavingsTips = ({ suggestions, regime }) => {
    if (!suggestions || suggestions.length === 0) {
        return null;
    }

    const totalPotentialSavings = suggestions.reduce((sum, s) => sum + (s.potentialSaving || 0), 0);

    return (
        <div className="glass-card fade-in" style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.05) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: 'var(--success-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem'
                }}>
                    💡
                </div>
                <div>
                    <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                        Tax Savings Opportunities
                    </h4>
                    {totalPotentialSavings > 0 && (
                        <p style={{ fontSize: '0.9rem', color: 'var(--success)', margin: 0, fontWeight: '600' }}>
                            Potential savings: Up to {formatCurrency(totalPotentialSavings)}
                        </p>
                    )}
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {suggestions.map((suggestion, index) => (
                    <div
                        key={index}
                        className="hover-lift"
                        style={{
                            background: 'var(--surface-glass)',
                            border: '1px solid var(--surface-glass-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '1rem',
                            transition: 'all var(--transition-base)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <i className="fas fa-check-circle" style={{ color: 'var(--success)', fontSize: '1.1rem' }}></i>
                                <strong style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>
                                    {suggestion.type}
                                </strong>
                            </div>
                            {suggestion.potentialSaving > 0 && (
                                <div style={{
                                    background: 'var(--success-gradient)',
                                    color: 'white',
                                    padding: '0.25rem 0.75rem',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '0.85rem',
                                    fontWeight: '600'
                                }}>
                                    Save {formatCurrency(suggestion.potentialSaving)}
                                </div>
                            )}
                        </div>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.6' }}>
                            {suggestion.message}
                        </p>
                    </div>
                ))}
            </div>

            {regime === 'old' && (
                <div style={{
                    marginTop: '1.5rem',
                    padding: '1rem',
                    background: 'rgba(79, 70, 229, 0.1)',
                    border: '1px solid rgba(79, 70, 229, 0.2)',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <i className="fas fa-info-circle" style={{ color: 'var(--info)', fontSize: '1.2rem', marginTop: '0.1rem' }}></i>
                        <div>
                            <h5 style={{ fontSize: '0.95rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                                Pro Tip: Compare with New Regime
                            </h5>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                                Even after maximizing deductions, the New Tax Regime might still be beneficial for you depending on your income level. Try the New Regime calculator to compare!
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaxSavingsTips;
