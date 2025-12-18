import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TaxCalculator } from '../utils/tax-calculator';
import { useStorage } from '../hooks/useStorage';
import { CONFIG } from '../utils/config';
import { formatCurrency, formatNumber } from '../utils/formatters';
import TaxVisualization from '../components/TaxVisualization';
import TaxSavingsTips from '../components/TaxSavingsTips';
import ExportButtons from '../components/ExportButtons';

const TaxCalculatorOld = () => {
    const { getCalculation, saveCalculation } = useStorage();
    const [fy, setFY] = useState(localStorage.getItem(CONFIG.STORAGE_KEYS.DEFAULT_FY) || CONFIG.CURRENT_FY);

    // State for inputs
    const [incomeData, setIncomeData] = useState({
        salary: '',
        houseProperty: '',
        business: '',
        capitalGains: '',
        other: ''
    });

    const [deductionData, setDeductionData] = useState({
        section80C: '',
        section80D: '',
        section80DParents: '',
        section80G: '',
        section24: '',
        nps80CCD1B: '',
        others: ''
    });

    const [result, setResult] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    const [showBreakdown, setShowBreakdown] = useState(false);

    // Load saved data
    useEffect(() => {
        const saved = getCalculation('old');
        if (saved) {
            setFY(saved.financialYear || CONFIG.CURRENT_FY);
            setIncomeData(prev => ({ ...prev, ...saved.incomeBreakdown }));
            setDeductionData(prev => ({ ...prev, ...saved.deductionBreakdown }));
        }
    }, []);

    const handleIncomeChange = (e) => {
        const { name, value } = e.target;
        setIncomeData(prev => ({ ...prev, [name]: value }));
    };

    const handleDeductionChange = (e) => {
        const { name, value } = e.target;
        setDeductionData(prev => ({ ...prev, [name]: value }));
    };

    const handleCalculate = () => {
        try {
            const calculation = TaxCalculator.calculateOldRegime(incomeData, deductionData, fy);
            setResult(calculation);

            const suggs = TaxCalculator.getSuggestions(calculation);
            setSuggestions(suggs);

            saveCalculation('old', calculation);
        } catch (error) {
            console.error(error);
        }
    };

    // Auto calculate on valid input change? Maybe too heavy. Let's do explicit Calculate button for now, or debounce.
    // Given the complexity, explicit button or debounce is fine. I'll stick to Calculate for clarity.

    return (
        <div className="container container-lg fade-in" style={{ padding: '4rem' }}>
            <div className="flex-between mb-3">
                <Link to="/dashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <i className="fas fa-arrow-left"></i> Back to Dashboard
                </Link>
                <div style={{ minWidth: '200px' }}>
                    <select className="form-select" value={fy} onChange={(e) => setFY(e.target.value)}>
                        {CONFIG.FINANCIAL_YEARS.map(year => (
                            <option key={year.value} value={year.value}>{year.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            <h1 className="mb-4">Old Tax Regime Calculator</h1>

            <div className="grid-2" style={{ gap: '2rem', display: 'grid', gridTemplateColumns: '3fr 2fr' }}>
                <div>
                    {/* Income Section */}
                    <div className="glass-card mb-3">
                        <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--surface-glass-border)', paddingBottom: '0.5rem' }}>
                            <i className="fas fa-money-bill-wave" style={{ color: 'var(--success)' }}></i> Income Details
                        </h3>
                        <div className="grid-2" style={{ gap: '1rem', display: 'grid' }}>
                            <div className="form-group">
                                <label className="form-label">Salary (Basic + Allowances)</label>
                                <input type="number" name="salary" className="form-input" value={incomeData.salary} onChange={handleIncomeChange} placeholder="0" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Income from House Property</label>
                                <input type="number" name="houseProperty" className="form-input" value={incomeData.houseProperty} onChange={handleIncomeChange} placeholder="0" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Business / Profession</label>
                                <input type="number" name="business" className="form-input" value={incomeData.business} onChange={handleIncomeChange} placeholder="0" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Capital Gains</label>
                                <input type="number" name="capitalGains" className="form-input" value={incomeData.capitalGains} onChange={handleIncomeChange} placeholder="0" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Other Sources</label>
                                <input type="number" name="other" className="form-input" value={incomeData.other} onChange={handleIncomeChange} placeholder="Interest, etc." />
                            </div>
                        </div>
                    </div>

                    {/* Deductions Section */}
                    <div className="glass-card mb-3">
                        <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '1rem', borderBottom: '1px solid var(--surface-glass-border)', paddingBottom: '0.5rem' }}>
                            <i className="fas fa-hand-holding-usd" style={{ color: 'var(--warning)' }}></i> Deductions
                        </h3>
                        <div className="grid-2" style={{ gap: '1rem', display: 'grid' }}>
                            <div className="form-group">
                                <label className="form-label">Section 80C (Max 1.5L)</label>
                                <input type="number" name="section80C" className="form-input" value={deductionData.section80C} onChange={handleDeductionChange} placeholder="PPF, LIC, EPF..." />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Section 80D (Self/Family)</label>
                                <input type="number" name="section80D" className="form-input" value={deductionData.section80D} onChange={handleDeductionChange} placeholder="Medical Insurance" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Section 80D (Parents)</label>
                                <input type="number" name="section80DParents" className="form-input" value={deductionData.section80DParents} onChange={handleDeductionChange} placeholder="Parents Medical" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Section 24 (Home Loan Interest)</label>
                                <input type="number" name="section24" className="form-input" value={deductionData.section24} onChange={handleDeductionChange} placeholder="Max 2L" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">NPS (80CCD 1B)</label>
                                <input type="number" name="nps80CCD1B" className="form-input" value={deductionData.nps80CCD1B} onChange={handleDeductionChange} placeholder="Max 50k" />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Other Deductions</label>
                                <input type="number" name="others" className="form-input" value={deductionData.others} onChange={handleDeductionChange} placeholder="Total others" />
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary btn-full btn-lg" onClick={handleCalculate}>Calculate Tax</button>
                </div>

                {/* Results Sidebar */}
                <div>
                    <div className="glass-card sticky" style={{ position: 'sticky', top: '2rem' }}>
                        <h3 className="section-title mb-3">Tax Summary</h3>

                        {result ? (
                            <div className="result-details">
                                <div className="result-item flex-between mb-2">
                                    <span>Total Income</span>
                                    <strong>{formatCurrency(result.totalIncome)}</strong>
                                </div>
                                <div className="result-item flex-between mb-2">
                                    <span>Total Deductions</span>
                                    <strong className="text-warning">-{formatCurrency(result.totalDeductions)}</strong>
                                </div>
                                <div className="result-item flex-between mb-2" style={{ borderTop: '1px solid var(--surface-glass-border)', paddingTop: '0.5rem' }}>
                                    <span>Taxable Income</span>
                                    <strong>{formatCurrency(result.taxableIncome)}</strong>
                                </div>

                                <div className="result-item flex-between mb-2 mt-3">
                                    <span>Tax on Income</span>
                                    <strong>{formatCurrency(result.grossTax)}</strong>
                                </div>
                                {result.rebate > 0 && (
                                    <div className="result-item flex-between mb-2">
                                        <span>Rebate 87A</span>
                                        <strong className="text-success">-{formatCurrency(result.rebate)}</strong>
                                    </div>
                                )}
                                {result.surcharge > 0 && (
                                    <div className="result-item flex-between mb-2">
                                        <span>Surcharge</span>
                                        <strong>+{formatCurrency(result.surcharge)}</strong>
                                    </div>
                                )}
                                <div className="result-item flex-between mb-2">
                                    <span>Cess (4%)</span>
                                    <strong>+{formatCurrency(result.cess)}</strong>
                                </div>

                                <div className="result-item flex-between mt-4 pt-2" style={{ borderTop: '1px solid var(--surface-glass-border)' }}>
                                    <span style={{ fontSize: '1.2rem' }}>Total Tax</span>
                                    <strong className="text-gradient" style={{ fontSize: '1.5rem' }}>{formatCurrency(result.totalTaxLiability)}</strong>
                                </div>

                                <div className="mt-3">
                                    <ExportButtons result={result} regime="old" />
                                </div>

                                <button className="btn btn-outline btn-full mt-3" onClick={() => setShowBreakdown(!showBreakdown)}>
                                    <i className="fas fa-chart-bar btn-icon"></i>
                                    {showBreakdown ? 'Hide' : 'View'} Charts & Breakdown
                                </button>

                                {showBreakdown && (
                                    <div className="breakdown-section mt-3 fade-in" style={{ borderTop: '2px solid var(--surface-glass-border)', paddingTop: '1rem' }}>
                                        <TaxVisualization result={result} />
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-center text-secondary py-5">
                                Enter your income and deductions to see the tax breakdown.
                            </p>
                        )}
                    </div>

                    {suggestions.length > 0 && (
                        <div className="mt-3">
                            <TaxSavingsTips suggestions={suggestions} regime="old" />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaxCalculatorOld;
