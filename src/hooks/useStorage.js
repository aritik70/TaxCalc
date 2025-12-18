import { CONFIG } from '../utils/config';

export const useStorage = () => {
    // Get calculation data
    const getCalculation = (regime = 'old') => {
        try {
            const key = `taxcalc_${regime}_calculation`;
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error reading from storage', error);
            return null;
        }
    };

    // Save calculation
    const saveCalculation = (regime, calculation) => {
        try {
            const key = `taxcalc_${regime}_calculation`;
            localStorage.setItem(key, JSON.stringify(calculation));
        } catch (error) {
            console.error('Error saving to storage', error);
        }
    };

    // Get HRA calculation
    const getHRACalculation = () => {
        try {
            const data = localStorage.getItem(CONFIG.STORAGE_KEYS.HRA_CALC);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error reading HRA calc', error);
            return null;
        }
    };

    // Save HRA calculation
    const saveHRACalculation = (calculation) => {
        try {
            localStorage.setItem(CONFIG.STORAGE_KEYS.HRA_CALC, JSON.stringify(calculation));
        } catch (error) {
            console.error('Error saving HRA calc', error);
        }
    };

    // Export all data
    const exportData = () => {
        try {
            const data = {
                oldRegime: getCalculation('old'),
                newRegime: getCalculation('new'),
                hra: getHRACalculation(),
                exportedAt: new Date().toISOString()
            };

            const dataStr = JSON.stringify(data, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);

            const link = document.createElement('a');
            link.href = url;
            link.download = `taxcalc_data_${Date.now()}.json`;
            link.click();

            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Export failed', error);
        }
    };

    // Import data
    const importData = (file, callback) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);

                if (data.oldRegime) saveCalculation('old', data.oldRegime);
                if (data.newRegime) saveCalculation('new', data.newRegime);
                if (data.hra) saveHRACalculation(data.hra);

                callback && callback(true, 'Data imported successfully');
            } catch (error) {
                callback && callback(false, 'Invalid backup file');
            }
        };
        reader.readAsText(file);
    };

    const clearAllData = () => {
        localStorage.removeItem(CONFIG.STORAGE_KEYS.OLD_CALC);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.NEW_CALC);
        localStorage.removeItem(CONFIG.STORAGE_KEYS.HRA_CALC);
        // Also clear separate keys if they differ
        localStorage.removeItem('taxcalc_old_calculation');
        localStorage.removeItem('taxcalc_new_calculation');
    };

    return {
        getCalculation,
        saveCalculation,
        getHRACalculation,
        saveHRACalculation,
        exportData,
        importData,
        clearAllData
    };
};
