import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();
    const isHome = location.pathname === '/' || location.pathname === '/index.html';
    const isDashboard = location.pathname === '/dashboard';
    const isCalculatorPage = location.pathname.includes('tax-') || location.pathname.includes('hra-calculator');
    const hideHeader = isHome || isDashboard || isCalculatorPage;

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {!hideHeader && <Header />}
            <main style={{ flex: 1, padding: '1rem' }}>
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
