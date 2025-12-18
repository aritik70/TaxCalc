import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="app-footer">
            <div className="footer-links">
                <Link to="/" className="footer-link">Home</Link>
                <Link to="/dashboard" className="footer-link">Dashboard</Link>
                <Link to="/faq" className="footer-link">FAQ</Link>
                <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
                <Link to="/contact-us" className="footer-link">Contact Us</Link>
            </div>
            <div className="copyright">
                &copy; {new Date().getFullYear()} TaxCalc Pro. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
