import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../utils/config';

const Header = () => {
    const [theme, setTheme] = useState(localStorage.getItem(CONFIG.STORAGE_KEYS.THEME) || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    return (
        <header className="header container container-lg" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem',
            flexWrap: 'wrap',
            gap: '2rem',
            paddingTop: '2rem',
            paddingLeft: '4rem',
            paddingRight: '4rem'
        }}>
            <Link to="/" className="logo-section" style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none' }}>
                <div className="logo-icon" style={{ fontSize: '2.5rem', background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    <i className="fas fa-calculator"></i>
                </div>
                <div>
                    <div className="logo-text" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>TaxCalc Pro</div>
                </div>
            </Link>
            <div className="header-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Link to="/" className="btn btn-outline"
                    style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', borderRadius: '2rem', textDecoration: 'none', color: 'var(--text-primary)' }}>
                    <i className="fas fa-home"></i> Home
                </Link>
                <div className="theme-toggle" onClick={toggleTheme} style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'var(--surface-glass)',
                    border: '2px solid var(--surface-glass-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all var(--transition-base)',
                    fontSize: '1.25rem'
                }}>
                    <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`}></i>
                </div>
            </div>
        </header>
    );
};

export default Header;
