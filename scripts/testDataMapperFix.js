// Test script to verify DataMapper header normalization fix
const DataMapper = require('../utils/DataMapper');

console.log('\n══════════════════════════════════════════════════════════════════════════');
console.log('🧪 TESTING DATAMAPPER HEADER NORMALIZATION FIX');
console.log('══════════════════════════════════════════════════════════════════════════\n');

try {
    const methodMapping = DataMapper.buildMethodMapping(0);
    
    console.log('📋 TOTAL METHODS MAPPED:', Object.keys(methodMapping).length);
    console.log('\n🔍 CHECKING FOR "OTHER DETAILS" METHODS:\n');
    
    // Check for Nature of Transaction
    if (methodMapping.selectNatureOfTransaction) {
        console.log('✅ selectNatureOfTransaction:', methodMapping.selectNatureOfTransaction);
    } else {
        console.log('❌ selectNatureOfTransaction: NOT FOUND');
    }
    
    // Check for Optionals
    if (methodMapping.selectOptionals) {
        console.log('✅ selectOptionals:', methodMapping.selectOptionals);
    } else {
        console.log('❌ selectOptionals: NOT FOUND');
    }
    
    // Check for Trade Terms
    if (methodMapping.selectTradeTerms) {
        console.log('✅ selectTradeTerms:', methodMapping.selectTradeTerms);
    } else {
        console.log('❌ selectTradeTerms: NOT FOUND');
    }
    
    console.log('\n📊 ALL MAPPED METHODS:');
    console.log('══════════════════════════════════════════════════════════════════════════');
    Object.entries(methodMapping).forEach(([method, value], index) => {
        const truncatedValue = value.length > 60 ? value.substring(0, 60) + '...' : value;
        console.log(`${(index + 1).toString().padStart(2)}. ${method.padEnd(40)} = ${truncatedValue}`);
    });
    console.log('══════════════════════════════════════════════════════════════════════════\n');
    
} catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error(error.stack);
}
