import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HRACalculator } from '../utils/hra-calculator';
import { useStorage } from '../hooks/useStorage';
import { formatCurrency, formatNumber } from '../utils/formatters';

const HRACalculatorPage = () => {
    const { getHRACalculation, saveHRACalculation } = useStorage();

    // State for inputs
    const [inputs, setInputs] = useState({
        basicSalary: '',
        da: '',
        hraReceived: '',
        rentPaid: '',
        cityType: 'metro'
    });

    // State for results
    const [result, setResult] = useState(null);
    const [tips, setTips] = useState([]);
    const [showSteps, setShowSteps] = useState(false);

    // Load saved data on mount
    useEffect(() => {
        const saved = getHRACalculation();
        if (saved) {
            setInputs({
                basicSalary: saved.basicSalary || '',
                da: saved.da || '',
                hraReceived: saved.hraReceived || '',
                rentPaid: saved.rentPaid || '',
                cityType: saved.cityType || 'metro'
            });
            // Auto calculate if data exists
            handleCalculate({
                basicSalary: saved.basicSalary,
                da: saved.da,
                hraReceived: saved.hraReceived,
                rentPaid: saved.rentPaid,
                cityType: saved.cityType
            });
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setInputs(prev => ({ ...prev, [name]: value }));
    };

    const handleCalculate = (data = inputs) => {
        try {
            const calculation = HRACalculator.calculate(
                data.basicSalary,
                data.da,
                data.hraReceived,
                data.rentPaid,
                data.cityType
            );
            setResult(calculation);

            // Get tips
            const newTips = HRACalculator.getTips(calculation, parseFloat(data.basicSalary), parseFloat(data.rentPaid));
            setTips(newTips);

        } catch (error) {
            // Handle incomplete inputs gracefully (e.g. while typing)
            // console.warn('Calculation error', error);
            setResult(null);
            setTips([]);
        }
    };

    // Calculate whenever inputs change (real-time)
    useEffect(() => {
        const timer = setTimeout(() => {
            handleCalculate();
        }, 300); // Debounce
        return () => clearTimeout(timer);
    }, [inputs]);

    const handleSave = () => {
        if (result) {
            saveHRACalculation({
                ...inputs,
                ...result
            });
            alert('Calculation saved successfully!'); // Use custom toast in real app
        }
    };

    return (
        <div className="calculator-container container container-lg fade-in" style={{ padding: '4rem' }}>
            <Link to="/dashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <i className="fas fa-arrow-left"></i> Back to Dashboard
            </Link>

            <h1>
                <i className="fas fa-home" style={{ color: 'var(--success)', marginRight: '0.5rem' }}></i>
                HRA Calculator
            </h1>
            <p className="text-secondary mb-4">Calculate your House Rent Allowance exemption and tax savings</p>

            <div className="calculator-grid grid-2" style={{ gap: '2rem', gridTemplateColumns: '1fr 400px' }}>
                {/* Input Form */}
                <div>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="glass-card mb-3">
                            <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--surface-glass-border)', paddingBottom: '0.5rem' }}>
                                <i className="fas fa-edit" style={{ color: 'var(--primary)' }}></i>
                                Enter Details
                            </h3>

                            <div className="form-group">
                                <label className="form-label">Basic Salary (Monthly)</label>
                                <input type="number" name="basicSalary" className="form-input" placeholder="0" value={inputs.basicSalary} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label className="form-label">DA (Dearness Allowance) (Monthly)</label>
                                <input type="number" name="da" className="form-input" placeholder="0" value={inputs.da} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label className="form-label">HRA Received (Monthly)</label>
                                <input type="number" name="hraReceived" className="form-input" placeholder="0" value={inputs.hraReceived} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Rent Paid (Monthly)</label>
                                <input type="number" name="rentPaid" className="form-input" placeholder="0" value={inputs.rentPaid} onChange={handleChange} />
                            </div>

                            <div className="form-group">
                                <label className="form-label">City Type</label>
                                <select name="cityType" className="form-select" value={inputs.cityType} onChange={handleChange}>
                                    <option value="metro">Metro City (Delhi, Mumbai, Kolkata, Chennai)</option>
                                    <option value="non-metro">Non-Metro City</option>
                                </select>
                            </div>
                        </div>

                        <button type="button" className="btn btn-primary btn-full" onClick={handleSave}>
                            <i className="fas fa-save btn-icon"></i>
                            Save Calculation
                        </button>
                    </form>

                    {/* Tips Section */}
                    {tips.length > 0 && (
                        <div className="glass-card mt-3" style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                            <h3 className="section-title" style={{ color: 'var(--success)', fontSize: '1.25rem', marginBottom: '1rem' }}>
                                <i className="fas fa-lightbulb"></i> Optimization Tips
                            </h3>
                            <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                {tips.map((tip, index) => (
                                    <li key={index} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Results Panel */}
                <div className="result-card glass-card" style={{ height: 'fit-content' }}>
                    <h3 className="section-title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--surface-glass-border)', paddingBottom: '0.5rem' }}>
                        <i className="fas fa-chart-pie" style={{ color: 'var(--primary)' }}></i>
                        Exemption Summary
                    </h3>

                    {result ? (
                        <>
                            <div className="result-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--surface-glass-border)' }}>
                                <span>Exempt HRA (Monthly)</span>
                                <strong>{formatCurrency(result.exemptHRA)}</strong>
                            </div>

                            <div className="result-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--surface-glass-border)' }}>
                                <span>Exempt HRA (Annual)</span>
                                <strong style={{ color: 'var(--success)' }}>{formatCurrency(result.annual.hraExemption)}</strong>
                            </div>

                            <div className="result-item" style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--surface-glass-border)' }}>
                                <span>Taxable HRA (Annual)</span>
                                <strong style={{ color: 'var(--warning)' }}>{formatCurrency(result.annual.taxableHRA)}</strong>
                            </div>

                            <div className="result-item result-total" style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', fontSize: '1.25rem', fontWeight: 'bold' }}>
                                <span>Estimated Tax Saved</span>
                                <strong className="text-gradient accent" style={{ background: 'var(--success-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                    {formatCurrency(result.annual.taxSavings)}
                                </strong>
                            </div>

                            <div className="mt-3 text-center">
                                <div className="text-secondary" style={{ fontSize: '0.875rem' }}>Based on 30% tax slab</div>
                            </div>

                            <button className="btn btn-outline btn-full mt-3" onClick={() => setShowSteps(!showSteps)}>
                                <i className="fas fa-list-ol btn-icon"></i>
                                {showSteps ? 'Hide Calculation Steps' : 'View Calculation Steps'}
                            </button>

                            {showSteps && (
                                <div className="mt-3 fade-in" style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Min of the following:</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Actual:</span>
                                        <strong>{formatCurrency(result.breakdown.actualHRA)}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                        <span>Rent - 10% Basic:</span>
                                        <strong>{formatCurrency(result.breakdown.rentMinusBasic)}</strong>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span>{result.breakdown.percentage}% Basic:</span>
                                        <strong>{formatCurrency(result.breakdown.salaryPercentage)}</strong>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <p className="text-secondary text-center">Enter details to see calculation</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HRACalculatorPage;
