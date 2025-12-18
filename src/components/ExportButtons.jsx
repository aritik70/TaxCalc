import React, { useState } from 'react';
import { ExportUtils } from '../utils/exportUtils';

const ExportButtons = ({ result, regime }) => {
    const [showMenu, setShowMenu] = useState(false);

    if (!result) return null;

    const handleExport = (format) => {
        switch (format) {
            case 'pdf':
                ExportUtils.exportToPDF(result, regime);
                break;
            case 'csv':
                ExportUtils.exportToCSV(result, regime);
                break;
            case 'excel':
                ExportUtils.exportToExcel(result, regime);
                break;
            case 'print':
                ExportUtils.printReport(result, regime);
                break;
            default:
                break;
        }
        setShowMenu(false);
    };

    return (
        <div style={{ position: 'relative' }}>
            <button
                className="btn btn-primary btn-full"
                onClick={() => setShowMenu(!showMenu)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
                <i className="fas fa-download"></i>
                Export Report
                <i className={`fas fa-chevron-${showMenu ? 'up' : 'down'}`} style={{ fontSize: '0.8rem' }}></i>
            </button>

            {showMenu && (
                <div
                    className="glass-card fade-in"
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        marginTop: '0.5rem',
                        zIndex: 1000,
                        padding: '0.5rem',
                        border: '1px solid var(--surface-glass-border)'
                    }}
                >
                    <button
                        className="btn btn-outline btn-full"
                        onClick={() => handleExport('pdf')}
                        style={{
                            marginBottom: '0.5rem',
                            justifyContent: 'flex-start',
                            padding: '0.75rem 1rem'
                        }}
                    >
                        <i className="fas fa-file-pdf" style={{ color: '#ef4444', marginRight: '0.75rem' }}></i>
                        Download PDF Report
                    </button>

                    <button
                        className="btn btn-outline btn-full"
                        onClick={() => handleExport('excel')}
                        style={{
                            marginBottom: '0.5rem',
                            justifyContent: 'flex-start',
                            padding: '0.75rem 1rem'
                        }}
                    >
                        <i className="fas fa-file-excel" style={{ color: '#10b981', marginRight: '0.75rem' }}></i>
                        Download Excel File
                    </button>

                    <button
                        className="btn btn-outline btn-full"
                        onClick={() => handleExport('csv')}
                        style={{
                            marginBottom: '0.5rem',
                            justifyContent: 'flex-start',
                            padding: '0.75rem 1rem'
                        }}
                    >
                        <i className="fas fa-file-csv" style={{ color: '#3b82f6', marginRight: '0.75rem' }}></i>
                        Download CSV File
                    </button>

                    <button
                        className="btn btn-outline btn-full"
                        onClick={() => handleExport('print')}
                        style={{
                            justifyContent: 'flex-start',
                            padding: '0.75rem 1rem'
                        }}
                    >
                        <i className="fas fa-print" style={{ color: '#6b7280', marginRight: '0.75rem' }}></i>
                        Print Report
                    </button>
                </div>
            )}

            {showMenu && (
                <div
                    onClick={() => setShowMenu(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 999
                    }}
                />
            )}
        </div>
    );
};

export default ExportButtons;
