const XLSX = require('xlsx');
const path = require('path');

class DataMapper {
    /**
     * Reads TestData.xlsx and generalTabMapping.xlsx, builds method-to-value mapping
     * @param {number} rowIndex - Data row index in TestData.xlsx (0-based, where 0 is Row 2)
     * @returns {Object} - { methodName: value } mapping
     */
    static buildMethodMapping(rowIndex = 0) {
        const dataMappingPath = path.join(__dirname, 'generalTabMapping.xlsx');
        const testDataPath = path.join(__dirname, 'TestData.xlsx');

        // Read generalTabMapping.xlsx
        const dataMappingWorkbook = XLSX.readFile(dataMappingPath);
        const dataMappingSheet = dataMappingWorkbook.Sheets[dataMappingWorkbook.SheetNames[0]];
        const dataMappingRows = XLSX.utils.sheet_to_json(dataMappingSheet, { header: 1 });

        // Read TestData.xlsx
        const testDataWorkbook = XLSX.readFile(testDataPath);
        const testDataSheet = testDataWorkbook.Sheets['Imp_Data'];
        const testDataRows = XLSX.utils.sheet_to_json(testDataSheet, { header: 1 });

        // Build mapping: BusinessName -> VariableName
        const businessToVariable = {};
        for (let i = 0; i < dataMappingRows.length; i++) {
            const [businessName, locatorCode] = dataMappingRows[i];
            
            if (!businessName || !locatorCode || typeof locatorCode !== 'string') continue;
            
            // Extract variable name from locator code
            // Example: "this.declarationCategory_Dropdown_g = page.locator(...)"
            // Extract: "declarationCategory_Dropdown_g"
            const match = locatorCode.match(/this\.(\w+(?:_Dropdown_g|_Input_g))/);
            if (match) {
                businessToVariable[businessName] = match[1];
            }
        }

        // Get test data headers (Row 1) and values (Row 2 + rowIndex)
        const headers = testDataRows[0]; // Row 1
        const dataRow = testDataRows[1 + rowIndex]; // Row 2 is index 1, so Row 2 = 1 + 0

        // Build method mapping
        const methodMapping = {};
        
        for (let i = 0; i < headers.length; i++) {
            let businessName = headers[i];
            const value = dataRow[i];
            
            // Normalize header: Replace newlines with spaces for matching
            // "Other Details\nNature of Transaction" → "Other Details Nature of Transaction"
            if (businessName && typeof businessName === 'string') {
                businessName = businessName.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
            }
            
            // Skip if no value or business name not in mapping
            if (value === null || value === undefined || value === '' || !businessToVariable[businessName]) {
                continue;
            }

            const variableName = businessToVariable[businessName];
            const methodName = this.variableToMethodName(variableName);
            
            // Convert all values to strings (Playwright fill() requires strings)
            methodMapping[methodName] = String(value);
        }

        return methodMapping;
    }

    /**
     * Converts variable name to method name
     * @param {string} variableName - e.g., "declarationCategory_Dropdown_g" or "totalAmount_Input_g"
     * @returns {string} - e.g., "selectDeclarationCategory" or "fillTotalAmount"
     */
    static variableToMethodName(variableName) {
        // Remove suffix (_Dropdown_g or _Input_g)
        const baseName = variableName.replace(/_(Dropdown|Input)_g$/, '');
        
        // Determine prefix (select or fill)
        let prefix = '';
        if (variableName.includes('_Dropdown_g')) {
            prefix = 'select';
        } else if (variableName.includes('_Input_g')) {
            prefix = 'fill';
        } else {
            throw new Error(`Unknown variable type: ${variableName}`);
        }

        // Convert baseName to PascalCase, handling underscores
        // Example: "currencyCode_DeclarationDetails" → "CurrencyCodeDeclarationDetails"
        // Example: "declarationCategory" → "DeclarationCategory"
        const parts = baseName.split('_');
        const pascalParts = parts.map(part => part.charAt(0).toUpperCase() + part.slice(1));
        const pascalBaseName = pascalParts.join('');
        
        return prefix + pascalBaseName;
    }

    /**
     * Get all data for logging/debugging
     * @param {number} rowIndex 
     * @returns {Object} - Contains headers, dataRow, mapping details
     */
    static getDebugInfo(rowIndex = 0) {
        const testDataPath = path.join(__dirname, 'TestData.xlsx');
        const testDataWorkbook = XLSX.readFile(testDataPath);
        const testDataSheet = testDataWorkbook.Sheets['Imp_Data'];
        const testDataRows = XLSX.utils.sheet_to_json(testDataSheet, { header: 1 });

        const headers = testDataRows[0];
        const dataRow = testDataRows[1 + rowIndex];

        const data = {};
        for (let i = 0; i < headers.length; i++) {
            data[headers[i]] = dataRow[i];
        }

        return {
            headers,
            dataRow,
            rowIndex: 1 + rowIndex,
            data
        };
    }
}

module.exports = DataMapper;
