import { CONFIG } from './config';
import { formatNumber } from './formatters';

// ============================================
// Tax Calculator Engine
// ============================================

export const TaxCalculator = {
    // Calculate total income from all sources
    calculateTotalIncome(incomeData) {
        let total = 0;

        for (const key in incomeData) {
            const value = parseFloat(incomeData[key]) || 0;
            total += value;
        }

        return total;
    },

    // Calculate total deductions
    calculateTotalDeductions(deductionData) {
        let total = 0;

        // Standard deduction for Old Regime is fixed at 50,000
        total += 50000;

        // Section 80C (max 1.5 lakh)
        const section80C = Math.min(
            parseFloat(deductionData.section80C || 0),
            CONFIG.DEDUCTION_LIMITS.SECTION_80C
        );
        total += section80C;

        // Section 80D (Medical insurance)
        const section80D = Math.min(
            parseFloat(deductionData.section80D || 0),
            CONFIG.DEDUCTION_LIMITS.SECTION_80D_SELF
        );
        total += section80D;

        // Section 80D for parents
        if (deductionData.section80DParents) {
            const section80DParents = Math.min(
                parseFloat(deductionData.section80DParents || 0),
                CONFIG.DEDUCTION_LIMITS.SECTION_80D_PARENTS
            );
            total += section80DParents;
        }

        // Section 80G (Donations)
        if (deductionData.section80G) {
            total += parseFloat(deductionData.section80G || 0);
        }

        // Section 24 (Home loan interest)
        if (deductionData.section24) {
            const section24 = Math.min(
                parseFloat(deductionData.section24 || 0),
                CONFIG.DEDUCTION_LIMITS.SECTION_24
            );
            total += section24;
        }

        // NPS 80CCD(1B)
        if (deductionData.nps80CCD1B) {
            const nps = Math.min(
                parseFloat(deductionData.nps80CCD1B || 0),
                CONFIG.DEDUCTION_LIMITS.NPS_80CCD_1B
            );
            total += nps;
        }

        // Other deductions
        if (deductionData.others) {
            total += parseFloat(deductionData.others || 0);
        }

        return total;
    },

    // Calculate tax from slabs
    calculateTaxFromSlabs(taxableIncome, slabs) {
        let totalTax = 0;
        const slabWise = [];

        for (let i = 0; i < slabs.length; i++) {
            const slab = slabs[i];
            const prevLimit = i === 0 ? 0 : slabs[i - 1].limit;
            const currentLimit = slab.limit;
            const rate = slab.rate;

            if (taxableIncome > prevLimit) {
                const taxableInSlab = Math.min(taxableIncome, currentLimit) - prevLimit;
                const taxInSlab = Math.round(taxableInSlab * rate);

                totalTax += taxInSlab;

                slabWise.push({
                    range: `₹${formatNumber(prevLimit)} - ${currentLimit === Infinity ? 'Above' : '₹' + formatNumber(currentLimit)}`,
                    rate: `${(rate * 100)}%`,
                    taxableAmount: taxableInSlab,
                    tax: taxInSlab
                });
            }
        }

        return {
            totalTax: Math.round(totalTax),
            slabWise
        };
    },

    // Calculate surcharge
    calculateSurcharge(income, tax, regime = 'old') {
        let surchargeRate = 0;

        // Surcharge slabs logic
        if (income > 5000000 && income <= 10000000) surchargeRate = 0.10;
        else if (income > 10000000 && income <= 20000000) surchargeRate = 0.15;
        else if (income > 20000000 && income <= 50000000) surchargeRate = 0.25;
        else if (income > 50000000) {
            surchargeRate = (regime === 'new') ? 0.25 : 0.37;
        }

        return Math.round(tax * surchargeRate);
    },

    // Calculate tax for old regime
    calculateOldRegime(incomeData, deductionData, financialYear = CONFIG.CURRENT_FY) {
        const slabs = CONFIG.TAX_SLABS_OLD; // Old regime slabs are constant

        // Calculate total income
        const totalIncome = this.calculateTotalIncome(incomeData);

        // Calculate total deductions
        const totalDeductions = this.calculateTotalDeductions(deductionData);

        // Taxable income
        const taxableIncome = Math.max(0, totalIncome - totalDeductions);

        // Calculate tax
        const taxBreakdown = this.calculateTaxFromSlabs(taxableIncome, slabs);

        // Apply rebate under Section 87A
        let rebate = 0;
        if (taxableIncome <= CONFIG.REBATE_87A.OLD.limit) {
            rebate = Math.min(taxBreakdown.totalTax, CONFIG.REBATE_87A.OLD.amount);
        }

        const taxAfterRebate = Math.max(0, taxBreakdown.totalTax - rebate);

        // Calculate surcharge
        const surcharge = this.calculateSurcharge(taxableIncome, taxAfterRebate, 'old');

        // Calculate cess
        const cess = Math.round((taxAfterRebate + surcharge) * CONFIG.CESS_RATE);

        // Total tax liability
        const totalTaxLiability = taxAfterRebate + surcharge + cess;

        return {
            regime: 'old',
            financialYear,
            totalIncome,
            totalDeductions,
            taxableIncome,
            slabWiseTax: taxBreakdown.slabWise,
            grossTax: taxBreakdown.totalTax,
            rebate,
            taxAfterRebate,
            surcharge,
            cess,
            totalTaxLiability,
            effectiveTaxRate: totalIncome > 0 ? ((totalTaxLiability / totalIncome) * 100).toFixed(2) : 0,
            incomeBreakdown: incomeData,
            deductionBreakdown: deductionData
        };
    },

    // Calculate tax for new regime
    calculateNewRegime(incomeData, financialYear = CONFIG.CURRENT_FY) {
        const slabs = CONFIG.TAX_SLABS_NEW[financialYear] || CONFIG.TAX_SLABS_NEW[CONFIG.CURRENT_FY];

        // Calculate total income
        const totalIncome = this.calculateTotalIncome(incomeData);

        // New regime allows only standard deduction (varies by year)
        const standardDeduction = CONFIG.DEDUCTION_LIMITS.STANDARD_DEDUCTION[financialYear] || 50000;

        // Taxable income
        const taxableIncome = Math.max(0, totalIncome - standardDeduction);

        // Calculate tax
        const taxBreakdown = this.calculateTaxFromSlabs(taxableIncome, slabs);

        // Rebate under Section 87A for New Regime
        let rebate = 0;
        if (taxableIncome <= CONFIG.REBATE_87A.NEW.limit) {
            rebate = Math.min(taxBreakdown.totalTax, CONFIG.REBATE_87A.NEW.amount);
        }

        let taxAfterRebate = Math.max(0, taxBreakdown.totalTax - rebate);

        // Apply marginal relief for 7L limit if applicable
        if (taxableIncome > CONFIG.REBATE_87A.NEW.limit && taxableIncome <= 727777) {
            const incomeOverLimit = taxableIncome - CONFIG.REBATE_87A.NEW.limit;
            if (taxAfterRebate > incomeOverLimit) {
                taxAfterRebate = incomeOverLimit;
            }
        }

        // Calculate surcharge
        const surcharge = this.calculateSurcharge(taxableIncome, taxAfterRebate, 'new');

        // Calculate cess
        const cess = Math.round((taxAfterRebate + surcharge) * CONFIG.CESS_RATE);

        // Total tax liability
        const totalTaxLiability = taxAfterRebate + surcharge + cess;

        return {
            regime: 'new',
            financialYear,
            totalIncome,
            totalDeductions: standardDeduction,
            taxableIncome,
            slabWiseTax: taxBreakdown.slabWise,
            grossTax: taxBreakdown.totalTax,
            rebate: taxBreakdown.totalTax - taxAfterRebate, // Effective rebate including marginal relief
            taxAfterRebate,
            surcharge,
            cess,
            totalTaxLiability,
            effectiveTaxRate: totalIncome > 0 ? ((totalTaxLiability / totalIncome) * 100).toFixed(2) : 0,
            incomeBreakdown: incomeData,
            deductionBreakdown: { standardDeduction }
        };
    },

    // Compare both regimes
    compareRegimes(incomeData, deductionData, financialYear = CONFIG.CURRENT_FY) {
        const oldRegime = this.calculateOldRegime(incomeData, deductionData, financialYear);
        const newRegime = this.calculateNewRegime(incomeData, financialYear);

        const savings = oldRegime.totalTaxLiability - newRegime.totalTaxLiability;
        const betterRegime = savings > 0 ? 'new' : 'old';

        return {
            oldRegime,
            newRegime,
            savings: Math.abs(savings),
            betterRegime,
            savingsPercentage: oldRegime.totalTaxLiability > 0
                ? ((Math.abs(savings) / oldRegime.totalTaxLiability) * 100).toFixed(2)
                : 0
        };
    },

    // Get tax saving suggestions
    getSuggestions(calculation) {
        const suggestions = [];

        if (calculation.regime === 'old') {
            const deductions = calculation.deductionBreakdown;

            // Section 80C
            const section80CUsed = parseFloat(deductions.section80C || 0);
            if (section80CUsed < CONFIG.DEDUCTION_LIMITS.SECTION_80C) {
                const remaining = CONFIG.DEDUCTION_LIMITS.SECTION_80C - section80CUsed;
                suggestions.push({
                    type: 'Section 80C',
                    message: `You can save up to ₹${formatNumber(remaining)} more in Section 80C investments`,
                    potentialSaving: Math.round(remaining * 0.3) // Assuming 30% tax bracket
                });
            }

            // Section 80D
            if (!deductions.section80D || parseFloat(deductions.section80D) === 0) {
                suggestions.push({
                    type: 'Section 80D',
                    message: 'Consider health insurance to claim up to ₹25,000 deduction',
                    potentialSaving: 7500
                });
            }

            // NPS
            if (!deductions.nps80CCD1B || parseFloat(deductions.nps80CCD1B) === 0) {
                suggestions.push({
                    type: 'NPS (80CCD1B)',
                    message: 'Invest in NPS to claim additional ₹50,000 deduction',
                    potentialSaving: 15000
                });
            }
        }

        return suggestions;
    }
};
