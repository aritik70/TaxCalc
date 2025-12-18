import { CONFIG } from './config';
import { formatNumber } from './formatters';

// ============================================
// HRA Calculator
// ============================================

export const HRACalculator = {
    // Calculate HRA exemption
    calculate(basicSalary, da, hraReceived, rentPaid, cityType = 'metro') {
        const basic = parseFloat(basicSalary) || 0;
        const dearnessAllowance = parseFloat(da) || 0;
        const hra = parseFloat(hraReceived) || 0;
        const rent = parseFloat(rentPaid) || 0;
        const isMetro = cityType === 'metro';

        if (basic < 0) throw new Error('Basic salary cannot be negative');
        if (hra < 0) throw new Error('HRA received cannot be negative');
        if (rent < 0) throw new Error('Rent paid cannot be negative');

        // Salary for HRA purpose = Basic + DA
        const salaryForHRA = basic + dearnessAllowance;

        // Calculate three components
        const actualHRA = hra;
        const percentageOfSalary = isMetro ? (salaryForHRA * 0.5) : (salaryForHRA * 0.4);
        const rentMinus10Percent = Math.max(0, rent - (salaryForHRA * 0.1));

        // HRA exemption is minimum of the three
        const hraExemption = Math.min(actualHRA, percentageOfSalary, rentMinus10Percent);

        // Taxable HRA
        const taxableHRA = Math.max(0, hra - hraExemption);

        // Annual calculations
        const annualBasic = basic * 12;
        const annualDA = dearnessAllowance * 12;
        const annualHRA = hra * 12;
        const annualRent = rent * 12;
        const annualExemption = hraExemption * 12;
        const annualTaxableHRA = taxableHRA * 12;

        return {
            monthly: {
                basicSalary: basic,
                da: dearnessAllowance,
                hraReceived: hra,
                rentPaid: rent,
                cityType,
                isMetro,
                salaryForHRA,
                calculations: {
                    actualHRA: {
                        amount: actualHRA,
                        description: 'Actual HRA received'
                    },
                    percentageOfSalary: {
                        amount: percentageOfSalary,
                        description: `${isMetro ? '50%' : '40%'} of Salary (Basic + DA)`,
                        percentage: isMetro ? 50 : 40
                    },
                    rentMinus10Percent: {
                        amount: rentMinus10Percent,
                        description: 'Rent paid minus 10% of Salary',
                        calculation: `₹${formatNumber(rent)} - ₹${formatNumber(salaryForHRA * 0.1)}`
                    }
                },
                hraExemption,
                taxableHRA,
                exemptionPercentage: hra > 0 ? ((hraExemption / hra) * 100).toFixed(2) : 0,
                breakdown: {
                    actualHRA,
                    rentMinusBasic: rentMinus10Percent,
                    salaryPercentage: percentageOfSalary,
                    percentage: isMetro ? 50 : 40
                }
            },
            annual: {
                basicSalary: annualBasic,
                da: annualDA,
                hraReceived: annualHRA,
                rentPaid: annualRent,
                hraExemption: annualExemption,
                taxableHRA: annualTaxableHRA,
                taxSavings: this.calculateTaxSavings(annualExemption)
            },
            exemptHRA: hraExemption,
            taxableHRA: taxableHRA,
            breakdown: {
                actualHRA,
                rentMinusBasic: rentMinus10Percent,
                salaryPercentage: percentageOfSalary,
                percentage: isMetro ? 50 : 40
            }
        };
    },

    // Calculate tax savings from HRA exemption
    calculateTaxSavings(exemption, taxBracket = 30) {
        const taxSaved = exemption * (taxBracket / 100);
        const cessOnTax = taxSaved * (CONFIG.CESS_RATE / 100);
        return Math.round(taxSaved + cessOnTax);
    },

    // Get HRA tips and suggestions
    getTips(calculation, basicSalary, rentPaid) {
        const tips = [];
        const monthly = calculation.monthly;
        const salaryForHRA = monthly.salaryForHRA;

        if (monthly.rentPaid === 0) {
            tips.push('You are not claiming any rent. If you are paying rent, make sure to include it to claim HRA exemption.');
        }

        if (monthly.hraExemption === 0 && monthly.hraReceived > 0) {
            tips.push('Your entire HRA is taxable. Consider paying rent to claim HRA exemption.');
        }

        const tenPercentSalary = salaryForHRA * 0.1;
        if (monthly.rentPaid > 0 && monthly.rentPaid <= tenPercentSalary) {
            tips.push(`Your rent is ₹${formatNumber(monthly.rentPaid)}, which is less than 10% of your salary (₹${formatNumber(tenPercentSalary)}). You may not get any HRA exemption.`);
        }

        const maxExemption = monthly.isMetro ? (salaryForHRA * 0.5) : (salaryForHRA * 0.4);
        if (monthly.hraExemption < maxExemption && monthly.rentPaid < monthly.hraReceived) {
            const optimalRent = maxExemption + (salaryForHRA * 0.1);
            tips.push(`To maximize HRA exemption, consider paying rent of at least ₹${formatNumber(optimalRent)} per month.`);
        }

        if (!monthly.isMetro) {
            const metroCalc = this.calculate(
                monthly.basicSalary,
                monthly.da,
                monthly.hraReceived,
                monthly.rentPaid,
                'metro'
            );
            const difference = metroCalc.monthly.hraExemption - monthly.hraExemption;
            if (difference > 0) {
                tips.push(`If you were in a metro city, your HRA exemption would be ₹${formatNumber(difference)} more per month.`);
            }
        }

        return tips;
    },

    // Validate inputs
    validateInputs(basicSalary, hraReceived, rentPaid) {
        const errors = [];
        if (!basicSalary || parseFloat(basicSalary) <= 0) errors.push('Basic salary must be greater than 0');
        if (!hraReceived || parseFloat(hraReceived) <= 0) errors.push('HRA received must be greater than 0');
        if (rentPaid && parseFloat(rentPaid) < 0) errors.push('Rent paid cannot be negative');
        return errors;
    }
};
