import React from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { formatCurrency } from '../utils/formatters';

// Register ChartJS components
ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const TaxVisualization = ({ result }) => {
    if (!result) return null;

    // Pie Chart - Tax Distribution
    const pieData = {
        labels: ['Total Tax', 'Net Income'],
        datasets: [{
            data: [result.totalTaxLiability, result.totalIncome - result.totalTaxLiability],
            backgroundColor: [
                'rgba(244, 63, 94, 0.8)',
                'rgba(16, 185, 129, 0.8)'
            ],
            borderColor: [
                'rgba(244, 63, 94, 1)',
                'rgba(16, 185, 129, 1)'
            ],
            borderWidth: 2
        }]
    };

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-primary'),
                    padding: 15,
                    font: {
                        size: 12,
                        family: 'Poppins'
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                displayColors: true,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const percentage = ((value / result.totalIncome) * 100).toFixed(1);
                        return `${label}: ${formatCurrency(value)} (${percentage}%)`;
                    }
                }
            }
        }
    };

    // Bar Chart - Income vs Tax Breakdown
    const barData = {
        labels: ['Total Income', 'Deductions', 'Taxable Income', 'Tax Liability'],
        datasets: [{
            label: 'Amount (₹)',
            data: [
                result.totalIncome,
                result.totalDeductions,
                result.taxableIncome,
                result.totalTaxLiability
            ],
            backgroundColor: [
                'rgba(79, 70, 229, 0.7)',
                'rgba(245, 158, 11, 0.7)',
                'rgba(59, 130, 246, 0.7)',
                'rgba(244, 63, 94, 0.7)'
            ],
            borderColor: [
                'rgba(79, 70, 229, 1)',
                'rgba(245, 158, 11, 1)',
                'rgba(59, 130, 246, 1)',
                'rgba(244, 63, 94, 1)'
            ],
            borderWidth: 2,
            borderRadius: 8
        }]
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                callbacks: {
                    label: function (context) {
                        return `${formatCurrency(context.parsed.y)}`;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                    callback: function (value) {
                        return '₹' + (value / 100000).toFixed(0) + 'L';
                    }
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                    font: {
                        size: 11
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    };

    // Slab-wise Bar Chart
    const slabLabels = result.slabWiseTax.map(slab => slab.range);
    const slabTaxes = result.slabWiseTax.map(slab => slab.tax);

    const slabBarData = {
        labels: slabLabels,
        datasets: [{
            label: 'Tax Amount',
            data: slabTaxes,
            backgroundColor: result.slabWiseTax.map((_, index) => {
                const colors = [
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(244, 63, 94, 0.7)',
                    'rgba(139, 92, 246, 0.7)'
                ];
                return colors[index % colors.length];
            }),
            borderColor: result.slabWiseTax.map((_, index) => {
                const colors = [
                    'rgba(16, 185, 129, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(244, 63, 94, 1)',
                    'rgba(139, 92, 246, 1)'
                ];
                return colors[index % colors.length];
            }),
            borderWidth: 2,
            borderRadius: 8
        }]
    };

    const slabBarOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                padding: 12,
                callbacks: {
                    title: function (context) {
                        return context[0].label;
                    },
                    label: function (context) {
                        const slab = result.slabWiseTax[context.dataIndex];
                        return [
                            `Tax: ${formatCurrency(context.parsed.y)}`,
                            `Rate: ${slab.rate}`,
                            `On: ${formatCurrency(slab.taxableAmount)}`
                        ];
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                    callback: function (value) {
                        return '₹' + (value / 1000).toFixed(0) + 'K';
                    }
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: getComputedStyle(document.documentElement).getPropertyValue('--text-secondary'),
                    font: {
                        size: 10
                    },
                    maxRotation: 45,
                    minRotation: 45
                },
                grid: {
                    display: false
                }
            }
        }
    };

    return (
        <div className="tax-visualization fade-in">
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fas fa-chart-pie" style={{ color: 'var(--primary)' }}></i>
                    Tax Distribution
                </h4>
                <div style={{ maxWidth: '350px', margin: '0 auto' }}>
                    <Pie data={pieData} options={pieOptions} />
                </div>
                <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                    Effective Tax Rate: <strong style={{ color: 'var(--text-primary)' }}>{result.effectiveTaxRate}%</strong>
                </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fas fa-chart-bar" style={{ color: 'var(--accent)' }}></i>
                    Income vs Tax Overview
                </h4>
                <Bar data={barData} options={barOptions} />
            </div>

            <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <i className="fas fa-layer-group" style={{ color: 'var(--success)' }}></i>
                    Slab-wise Tax Breakdown
                </h4>
                <Bar data={slabBarData} options={slabBarOptions} />
            </div>
        </div>
    );
};

export default TaxVisualization;
