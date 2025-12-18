// ============================================
// App Configuration & Constants
// ============================================

export const CONFIG = {
  APP_NAME: 'TaxCalc Pro',
  APP_VERSION: '1.1.0',
  CURRENT_FY: '2024-25',

  // Financial Years
  FINANCIAL_YEARS: [
    { value: '2025-26', label: 'FY 2025-26 (AY 2026-27)' },
    { value: '2024-25', label: 'FY 2024-25 (AY 2025-26)' },
    { value: '2023-24', label: 'FY 2023-24 (AY 2024-25)' },
    { value: '2022-23', label: 'FY 2022-23 (AY 2023-24)' }
  ],

  // Tax Slabs - Old Regime (Same for all recent years)
  TAX_SLABS_OLD: [
    { limit: 250000, rate: 0 },
    { limit: 500000, rate: 0.05 },
    { limit: 1000000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 }
  ],

  // Tax Slabs - New Regime
  TAX_SLABS_NEW: {
    '2023-24': [
      { limit: 300000, rate: 0 },
      { limit: 600000, rate: 0.05 },
      { limit: 900000, rate: 0.10 },
      { limit: 1200000, rate: 0.15 },
      { limit: 1500000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 }
    ],
    '2024-25': [
      { limit: 300000, rate: 0 },
      { limit: 700000, rate: 0.05 },
      { limit: 1000000, rate: 0.10 },
      { limit: 1200000, rate: 0.15 },
      { limit: 1500000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 }
    ],
    '2025-26': [
      { limit: 300000, rate: 0 },
      { limit: 700000, rate: 0.05 },
      { limit: 1000000, rate: 0.10 },
      { limit: 1200000, rate: 0.15 },
      { limit: 1500000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 }
    ]
  },

  // Deduction Limits
  DEDUCTION_LIMITS: {
    SECTION_80C: 150000,
    SECTION_80D_SELF: 25000,
    SECTION_80D_PARENTS: 25000,
    SECTION_80D_SENIOR: 50000,
    SECTION_24: 200000,
    STANDARD_DEDUCTION: {
      '2023-24': 50000,
      '2024-25': 75000,
      '2025-26': 75000
    },
    NPS_80CCD_1B: 50000
  },

  // Cess & Surcharge
  CESS_RATE: 0.04,
  SURCHARGE_SLABS: [
    { limit: 5000000, rate: 0.10 },
    { limit: 10000000, rate: 0.15 },
    { limit: 20000000, rate: 0.25 },
    { limit: Infinity, rate: 0.37 } // Note: Reduced to 25% for New Regime > 5Cr in 2023-24+
  ],

  // Rebate 87A Limits
  REBATE_87A: {
    OLD: { limit: 500000, amount: 12500 },
    NEW: { limit: 700000, amount: 25000 }
  },

  // Income Categories
  INCOME_CATEGORIES: {
    SALARY: 'Salary',
    HOUSE_PROPERTY: 'House Property',
    BUSINESS: 'Business/Profession',
    CAPITAL_GAINS: 'Capital Gains',
    OTHER: 'Other Sources'
  },

  // Section 80C Options
  SECTION_80C_OPTIONS: [
    'EPF', 'PPF', 'ELSS', 'LIC Premium', 'Tuition Fees', 'Principal Repayment of Home Loan', 'Sukanya Samriddhi Yojana', 'NSC', 'Senior Citizen Savings Scheme'
  ],

  // LocalStorage Keys
  STORAGE_KEYS: {
    THEME: 'theme',
    DEFAULT_FY: 'defaultFY',
    OLD_CALC: 'taxcalc_old_calculation',
    NEW_CALC: 'taxcalc_new_calculation',
    HRA_CALC: 'taxcalc_hra_calculation'
  }
};
