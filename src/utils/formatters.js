// Format currency (Indian Rupees)
export const formatCurrency = (amount) => {
    if (amount === null || amount === undefined) return '₹0';

    const num = parseFloat(amount);
    if (isNaN(num)) return '₹0';

    // Indian numbering system
    const formatted = num.toLocaleString('en-IN', {
        maximumFractionDigits: 0,
        minimumFractionDigits: 0
    });

    return '₹' + formatted;
};

// Format number with commas
export const formatNumber = (num) => {
    if (num === null || num === undefined) return '0';
    return parseFloat(num).toLocaleString('en-IN');
};

// Parse currency input
export const parseCurrency = (value) => {
    if (!value) return 0;
    return parseFloat(value.toString().replace(/[₹,]/g, '')) || 0;
};
