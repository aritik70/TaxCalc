import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../utils/formatters';
import { useStorage } from '../hooks/useStorage';
import { CONFIG } from '../utils/config';

const Dashboard = () => {
    const { getCalculation } = useStorage();
    const [stats, setStats] = useState({
        totalTax: 0,
        savings: 0,
        effectiveRate: 0,
        totalDeductions: 0
    });
    const [fy, setFY] = useState(localStorage.getItem(CONFIG.STORAGE_KEYS.DEFAULT_FY) || CONFIG.CURRENT_FY);

    useEffect(() => {
        // Load data from storage (assuming we prioritize Old Regime for stats or show comparison if available)
        const oldCalc = getCalculation('old');
        const newCalc = getCalculation('new');

        // Simple logic: if both exist, show comparison savings. If only one, show that.
        // This logic mimics what a real dashboard might do.
        // For this port, we'll try to replicate the implied behavior of the stats cards.

        let totalTax = 0;
        let savings = 0;
        let effectiveRate = 0;
        let totalDeductions = 0;

        if (oldCalc) {
            totalTax = oldCalc.totalTaxLiability;
            effectiveRate = oldCalc.effectiveTaxRate;
            totalDeductions = oldCalc.totalDeductions;
            if (newCalc) {
                const diff = oldCalc.totalTaxLiability - newCalc.totalTaxLiability;
                savings = diff > 0 ? diff : 0; // Savings if switched to New
            }
        } else if (newCalc) {
            totalTax = newCalc.totalTaxLiability;
            effectiveRate = newCalc.effectiveTaxRate;
            totalDeductions = newCalc.totalDeductions;
        }

        setStats({
            totalTax,
            savings,
            effectiveRate,
            totalDeductions
        });
    }, [fy]);

    const handleFYChange = (e) => {
        const newFY = e.target.value;
        setFY(newFY);
        localStorage.setItem(CONFIG.STORAGE_KEYS.DEFAULT_FY, newFY);
        // In a real app, we might reload calculations for specific FY
    };

    return (
        <div className="dashboard container container-lg fade-in" style={{ padding: '2rem 4rem', maxWidth: '1400px', margin: '0 auto' }}>
            <div className="header" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '3rem',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingLeft: '0',
                paddingRight: '0'
            }}>
                <div className="logo-section" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div className="logo-icon" style={{ fontSize: '2rem' }}>
                        <i className="fas fa-calculator"></i>
                    </div>
                    <div>
                        <div className="logo-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>TaxCalc Pro</div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Home Button */}
                    <Link to="/" className="btn btn-outline" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <i className="fas fa-home"></i> Home
                    </Link>

                    {/* FY Selector */}
                    <div style={{ minWidth: '200px' }}>
                        <select
                            className="form-select"
                            value={fy}
                            onChange={handleFYChange}
                        >
                            {CONFIG.FINANCIAL_YEARS.map(year => (
                                <option key={year.value} value={year.value}>{year.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                <div className="stat-card glass-card hover-lift">
                    <div className="stat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div className="stat-label">Total Tax Liability</div>
                            <div className="stat-value text-gradient" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{formatCurrency(stats.totalTax)}</div>
                            <div className="stat-change text-secondary">
                                <i className="fas fa-chart-line"></i> Old Regime
                            </div>
                        </div>
                        <div className="stat-icon" style={{ width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: 'rgba(255,255,255,0.1)' }}>
                            <i className="fas fa-file-invoice-dollar" style={{ color: 'var(--primary)' }}></i>
                        </div>
                    </div>
                </div>

                <div className="stat-card glass-card hover-lift">
                    <div className="stat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div className="stat-label">Potential Savings</div>
                            <div className="stat-value text-gradient-accent" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{formatCurrency(stats.savings)}</div>
                            <div className="stat-change" style={{ color: 'var(--success)' }}>
                                <i className="fas fa-arrow-down"></i> Switch to New Regime
                            </div>
                        </div>
                        <div className="stat-icon" style={{ width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: 'rgba(255,255,255,0.1)' }}>
                            <i className="fas fa-piggy-bank" style={{ color: 'var(--success)' }}></i>
                        </div>
                    </div>
                </div>

                <div className="stat-card glass-card hover-lift">
                    <div className="stat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div className="stat-label">Effective Tax Rate</div>
                            <div className="stat-value" style={{ color: 'var(--info)', fontSize: '2.5rem', fontWeight: '800' }}>{stats.effectiveRate}%</div>
                            <div className="stat-change text-secondary">
                                <i className="fas fa-percentage"></i> On total income
                            </div>
                        </div>
                        <div className="stat-icon" style={{ width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: 'rgba(255,255,255,0.1)' }}>
                            <i className="fas fa-chart-pie" style={{ color: 'var(--info)' }}></i>
                        </div>
                    </div>
                </div>

                <div className="stat-card glass-card hover-lift">
                    <div className="stat-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <div className="stat-label">Total Deductions</div>
                            <div className="stat-value" style={{ color: 'var(--warning)', fontSize: '2.5rem', fontWeight: '800' }}>{formatCurrency(stats.totalDeductions)}</div>
                            <div className="stat-change text-secondary">
                                <i className="fas fa-receipt"></i> Claimed
                            </div>
                        </div>
                        <div className="stat-icon" style={{ width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', background: 'rgba(255,255,255,0.1)' }}>
                            <i className="fas fa-hand-holding-usd" style={{ color: 'var(--warning)' }}></i>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions" style={{ marginBottom: '3rem' }}>
                <h2 className="section-title" style={{ fontSize: '1.75rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <i className="fas fa-bolt" style={{ color: 'var(--primary)' }}></i>
                    Quick Actions
                </h2>

                <div className="actions-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                    <Link to="/tax-old-regime" className="action-card glass-card" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                        <div className="action-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                            <i className="fas fa-file-alt" style={{ background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Old Tax Regime</h3>
                        <p className="text-secondary">Calculate with all deductions</p>
                    </Link>

                    <Link to="/tax-new-regime" className="action-card glass-card hover-lift" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                        <div className="action-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                            <i className="fas fa-certificate" style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>New Tax Regime</h3>
                        <p className="text-secondary" style={{ margin: 0 }}>Simplified tax calculation</p>
                    </Link>

                    <Link to="/hra-calculator" className="action-card glass-card" style={{ padding: '2rem', textAlign: 'center', textDecoration: 'none', color: 'inherit', display: 'block' }}>
                        <div className="action-icon" style={{ fontSize: '3rem', marginBottom: '1rem' }}>
                            <i className="fas fa-home" style={{ background: 'var(--success-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}></i>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>HRA Calculator</h3>
                        <p className="text-secondary">Calculate rent exemption</p>
                    </Link>
                </div>
            </div>

            <div className="glass-card">
                <h3 className="section-title">
                    <i className="fas fa-info-circle" style={{ color: 'var(--info)' }}></i> Getting Started
                </h3>
                <div className="grid-2" style={{ gap: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
                    {/* Grid classes form css might handle simple grid, but inline style ensures structure */}
                    <div>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <i className="fas fa-1" style={{ color: 'var(--primary)' }}></i> Choose Your Tax Regime
                        </h4>
                        <p className="text-secondary">Select between Old Regime (with deductions) or New Regime (simplified slabs) based on your income and investments.</p>
                    </div>
                    {/* ... other steps ... */}
                    <div>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                            <i className="fas fa-2" style={{ color: 'var(--primary)' }}></i> Enter Your Income
                        </h4>
                        <p className="text-secondary">Input income from salary, house property, business, capital gains, and other sources to get accurate calculations.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
