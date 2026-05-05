
const XLSX = require('xlsx');
const path = require('path');

console.log('\n' + '═'.repeat(120));
console.log('🔍 CHECKING DATA MAPPING - Finding Missing Fields');
console.log('═'.repeat(120));

// Read TestData.xlsx
const testDataPath = path.join(__dirname, '..', 'utils', 'TestData.xlsx');
const testDataWorkbook = XLSX.readFile(testDataPath);
const testDataSheet = testDataWorkbook.Sheets['Imp_Data'];
const testDataRows = XLSX.utils.sheet_to_json(testDataSheet, { header: 1 });
const testDataHeaders = testDataRows[0];
const testDataValues = testDataRows[1];

// Read generalTabMapping.xlsx
const dataMappingPath = path.join(__dirname, '..', 'utils', 'generalTabMapping.xlsx');
const dataMappingWorkbook = XLSX.readFile(dataMappingPath);
const dataMappingSheet = dataMappingWorkbook.Sheets[dataMappingWorkbook.SheetNames[0]];
const dataMappingRows = XLSX.utils.sheet_to_json(dataMappingSheet, { header: 1 });

// Build mapping from generalTabMapping.xlsx
const businessNamesInMapping = new Set();
for (let i = 0; i < dataMappingRows.length; i++) {
    const [businessName] = dataMappingRows[i];
    if (businessName) {
        businessNamesInMapping.add(businessName);
    }
}

console.log(`\n📋 Total columns in TestData.xlsx: ${testDataHeaders.length}`);
console.log(`📋 Total business names in generalTabMapping.xlsx: ${businessNamesInMapping.size}\n`);

// Check for fields with data that are NOT in mapping
console.log('🔍 FIELDS WITH DATA NOT IN MAPPING (WILL NOT POPULATE):');
console.log('═'.repeat(120));

let missingCount = 0;
let lastMappedColumn = '';
let lastMappedIndex = -1;

for (let i = 0; i < testDataHeaders.length; i++) {
    const header = testDataHeaders[i];
    const value = testDataValues[i];
    
    // Check if this column has data
    const hasData = value !== null && value !== undefined && value !== '';
    
    if (hasData) {
        // Check if it's in the mapping
        if (!businessNamesInMapping.has(header)) {
            const columnLetter = XLSX.utils.encode_col(i);
            console.log(`\n❌ Column ${columnLetter} (${i + 1}):`);
            console.log(`   Header: "${header}"`);
            console.log(`   Value: ${value}`);
            console.log(`   ⚠️  NOT FOUND in generalTabMapping.xlsx`);
            missingCount++;
        } else {
            lastMappedColumn = header;
            lastMappedIndex = i;
        }
    }
}

console.log('\n' + '═'.repeat(120));
console.log('📊 SUMMARY:');
console.log(`   Fields with data NOT in mapping: ${missingCount}`);

if (lastMappedIndex >= 0) {
    const columnLetter = XLSX.utils.encode_col(lastMappedIndex);
    console.log(`   Last mapped column: Column ${columnLetter} (${lastMappedIndex + 1}) - "${lastMappedColumn}"`);
}

console.log('═'.repeat(120));

// Show which business names ARE in the mapping for "Other Details"
console.log('\n🔍 CHECKING "Other Details" fields in generalTabMapping.xlsx:');
console.log('═'.repeat(120));

const otherDetailsFields = Array.from(businessNamesInMapping).filter(name => 
    name && name.toLowerCase().includes('other details')
);

if (otherDetailsFields.length > 0) {
    console.log(`Found ${otherDetailsFields.length} "Other Details" fields in generalTabMapping.xlsx:`);
    otherDetailsFields.forEach((field, index) => {
        console.log(`   ${index + 1}. "${field}"`);
    });
} else {
    console.log('❌ NO "Other Details" fields found in generalTabMapping.xlsx');
}

console.log('═'.repeat(120));
