# 📊 Data-Driven Testing Guide - Import Declaration

## Overview
This framework implements **data-driven testing** using Excel files to populate the Import Declaration form automatically.

---

## 📁 Files Structure

### 1. **Excel Files** (in `utils/` folder)
- **`TestData.xlsx`** - Contains test data
  - Sheet: `Imp_Data`
  - Row 1: Column headers (business field names)
  - Row 2+: Test data values
  
- **`datamapping.xlsx`** - Maps business names to UI elements
  - Column A: Business field names (matches TestData.xlsx headers)
  - Column B: Locator code (e.g., `this.declarationCategory_Dropdown_g = page.locator(...)`)
  - Column C: Sample values (IGNORED by automation)

### 2. **Utility Files**
- **`utils/DataMapper.js`** - Core mapping engine
  - Reads both Excel files
  - Builds method-to-value mapping
  - Converts variable names to method names

### 3. **Test File**
- **`tests/mainTest.spec.js`** - Contains test step:
  - `Step 3b: Populate General Tab with Test Data from Excel`

---

## 🔄 How It Works

### Step-by-Step Process:

```
1. Read TestData.xlsx (Row 2, Sheet: Imp_Data)
   ├─ Get column headers: ["Declaration Category", "Total Amount", ...]
   └─ Get data values: ["H1", "6500", ...]

2. Read datamapping.xlsx
   ├─ Map: "Declaration Category" → "this.declarationCategory_Dropdown_g"
   └─ Extract variable name: "declarationCategory_Dropdown_g"

3. Convert variable to method name
   ├─ Remove suffix: "declarationCategory_Dropdown_g" → "declarationCategory"
   ├─ Determine prefix: "_Dropdown_g" → "select"
   ├─ Capitalize: "declarationCategory" → "DeclarationCategory"
   └─ Result: "selectDeclarationCategory"

4. Build mapping
   ├─ Method: "selectDeclarationCategory"
   └─ Value: "H1"

5. Execute in test
   └─ generalPage.selectDeclarationCategory("H1")
```

---

## 🧪 Testing the DataMapper

**Quick Test Script:** `scripts/testDataMapper.js`

```bash
node scripts/testDataMapper.js
```

**Output:**
```
✅ Generated 18 method mappings
✅ Reading from Row 1 in TestData.xlsx

Sample Method Mappings:
   selectDeclarationCategory("H1")
   selectTypeOfDeclaration("A")
   fillTotalAmount("6500")
   selectCurrencyCodeDeclarationDetails("KWD")
   fillTotalPackages("250")
   ...
```

---

## ▶️ Running the Test

### Run Step 3b only:
```bash
npx playwright test tests/mainTest.spec.js --grep "Step 3b" --headed
```

### Run all steps:
```bash
npx playwright test tests/mainTest.spec.js --headed
```

---

## 📋 Current Test Data (Row 2)

**Test Case:** `Imp_Accepted_H1_A`

**Fields with Data (18 total):**
| Business Field | Value | Method Called |
|----------------|-------|---------------|
| Declaration Category | H1 | selectDeclarationCategory("H1") |
| Type of Declaration | A | selectTypeOfDeclaration("A") |
| Total Amount | 6500 | fillTotalAmount("6500") |
| Currency Code | KWD | selectCurrencyCodeDeclarationDetails("KWD") |
| Total packages | 250 | fillTotalPackages("250") |
| Importer | Hassans - GB553202734852 | selectImporter("Hassans - GB553202734852") |
| Exporter | Whitworth Bros Ltd - GB250456912000 | selectExporter("Whitworth Bros Ltd - GB250456912000") |
| Type of Representation | Direct representation | selectTypeOfRepresentation("Direct representation") |
| Export Country | CN-CHINA | selectExportCountry("CN-CHINA") |
| Nationality of Active Means of Transport | CN-CHINA | selectNationalityOfActiveMeansOfTransport("CN-CHINA") |
| Inland Transport Mode | 1-Maritime transport | selectInlandTransportMode("1-Maritime transport") |
| Arrival Transport Type | 11-Name of the sea-going vessel | selectArrivalTransportType("11-Name of the sea-going vessel") |
| Arrival Transport ID | 7493 | fillArrivalTransportID("7493") |
| Mode of transport at Border | 1-Maritime transport | selectModeOfTransportAtBorder("1-Maritime transport") |
| Type of Location | A - Designated loc. (denotes Frontier) | selectTypeOfLocation("A - Designated loc. (denotes Frontier)") |
| Type of Address | U - UN/LOCODE | selectTypeOfAddress("U - UN/LOCODE") |
| Name of the Place | FXTFXTFXT - Felixstowe | fillNameOfThePlace("FXTFXTFXT - Felixstowe") |
| Is Transported in Container? | No - Goods are not transported in containers | selectIsTransportedInContainer("No - Goods are not transported in containers") |

---

## 🛠️ Method Name Conversion Rules

### Dropdown Fields → `select*` methods
```javascript
Variable: declarationCategory_Dropdown_g
Method:   selectDeclarationCategory

Variable: currencyCode_DeclarationDetails_Dropdown_g  
Method:   selectCurrencyCodeDeclarationDetails
```

### Input Fields → `fill*` methods
```javascript
Variable: totalAmount_Input_g
Method:   fillTotalAmount

Variable: arrivalTransportID_Input_g
Method:   fillArrivalTransportID
```

---

## 📝 Adding New Fields

### Step 1: Add to TestData.xlsx
1. Open `utils/TestData.xlsx`
2. Add new column header in Row 1
3. Add test value in Row 2

### Step 2: Add to datamapping.xlsx
1. Open `utils/datamapping.xlsx`
2. Add new row:
   - Column A: Business field name (must match TestData.xlsx header EXACTLY)
   - Column B: Locator code from page object
   - Column C: Sample value (optional, not used by automation)

### Step 3: Add Method to Page Object (if needed)
1. Open `pages/ImpDeclarationPage_General.js`
2. Add locator variable (if not exists)
3. Add method (if not exists):

```javascript
// For dropdown
async selectMyNewField(value) {
    await this.myNewField_Dropdown_g.click();
    await this.page.getByText(value).click();
}

// For input
async fillMyNewField(value) {
    await this.myNewField_Input_g.fill(value);
}
```

---

## ⚠️ Important Notes

### Naming Conventions:
- ✅ Variable names MUST end with `_Dropdown_g` or `_Input_g`
- ✅ Business field names in Column A must match TestData.xlsx headers EXACTLY
- ✅ Method names are auto-generated (no manual coding needed)

### Empty Values:
- Empty cells in TestData.xlsx are automatically skipped
- No error is thrown for empty values

### Error Handling:
- If method doesn't exist, warning is logged but test continues
- All errors are collected and displayed in summary at the end

---

## 📊 Test Output Example

```
════════════════════════════════════════════════════════════════════════════════
📊 DATA-DRIVEN TEST - GENERAL TAB POPULATION
════════════════════════════════════════════════════════════════════════════════

📂 Reading Excel files...
   - TestData.xlsx (Sheet: Imp_Data, Row: 2)
   - datamapping.xlsx (Column A → Column B mapping)

✅ Successfully mapped 18 fields
📋 Test Case: Row 1 from TestData.xlsx

🚀 Starting Form Population...
════════════════════════════════════════════════════════════════════════════════

   ✓ selectDeclarationCategory("H1")
   ✓ selectTypeOfDeclaration("A")
   ✓ fillTotalAmount("6500")
   ...

════════════════════════════════════════════════════════════════════════════════
📈 POPULATION SUMMARY
════════════════════════════════════════════════════════════════════════════════
   Total Fields:      18
   ✅ Successful:      16
   ❌ Failed:          2
════════════════════════════════════════════════════════════════════════════════
```

---

## 🎯 Benefits

✅ **No hardcoded values** - All data comes from Excel  
✅ **Easy to maintain** - Update Excel, not code  
✅ **Scalable** - Add new test cases by adding rows  
✅ **Reusable** - Same framework for multiple test scenarios  
✅ **Business-friendly** - Non-technical users can update test data  

---

## 🔧 Troubleshooting

### Issue: "Method not found" warning
**Cause:** Method doesn't exist in page object  
**Fix:** Add the method to `ImpDeclarationPage_General.js`

### Issue: Field not populated
**Cause:** Business field name mismatch between TestData.xlsx and datamapping.xlsx  
**Fix:** Ensure Column A in datamapping.xlsx matches TestData.xlsx header EXACTLY (case-sensitive, including spaces)

### Issue: Wrong method called
**Cause:** Variable naming issue in datamapping.xlsx Column B  
**Fix:** Ensure locator code follows pattern: `this.variableName_Dropdown_g` or `this.variableName_Input_g`

---

## 📞 Support

For issues or questions, check:
1. Run `node scripts/testDataMapper.js` to verify mapping
2. Check console output for detailed error messages
3. Verify Excel file structure matches expected format
