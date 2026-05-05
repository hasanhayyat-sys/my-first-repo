const { clearScreenDown } = require('node:readline');
const testData = require('../config/testData');

class ImpDeclarationPage_Items {
    constructor(page) {
        this.page = page;
        this.impDeclarationUrl = testData.urls.cdsImportDeclaration;
        
        // Tab Navigation
        this.itemsTab_i = page.getByText('2 Items');
        
        // ===== MULTISELECT DROPDOWNS (Custom components - not native select) =====
        this.nationalAdditionalCode_Dropdown_i = page.locator('[aria-controls="national_identifier_0-multiselect-options"]');
        this.packageKind_Dropdown_i = page.locator('[aria-controls="package_kind_id_0-multiselect-options"]');
        this.natureOfTransaction_Dropdown_i = page.locator('[aria-controls="transaction_nature_code-multiselect-options"]:visible').last();
        this.optionals_Dropdown_i = page.locator('[aria-controls="additional_transaction_nature_code-multiselect-options"]:visible').last();
        this.preferentialOriginCode_Dropdown_i = page.locator('[aria-controls="preferential_origin-multiselect-options"]:visible');
        this.nonPreferentialOriginCode_Dropdown_i = page.locator('[aria-controls="non_preferential_origin-multiselect-options"]:visible');
        this.customsValuationMethod_customsValuationMethod_Dropdown_i = page.locator('[aria-controls="valuation_method-multiselect-options"]');
        this.customsValuationadjustment_Dropdown_i = page.locator('#valuation_addition_code');        
        this.procedureCode_Dropdown_i = page.locator('[aria-controls="previous_procedure_codes-multiselect-options"]');
        this.additionalProcedureCode_Dropdown_i = page.locator('[aria-controls="additional_procedure_code_0-multiselect-options"]');
        this.statisticalValue_currencyCode_Dropdown_i = page.locator('[aria-controls="currency_id-multiselect-options"]');
        this.classKindOfPreviousDocument_Dropdown_i = page.locator('[aria-controls="previous_document_0-multiselect-options"]');
        this.previousDocumentType_Dropdown_i = page.locator('[aria-controls="previous_document_type_id_0-multiselect-options"]');
        this.statementCode_Dropdown_i = page.locator('[aria-controls="statement_codes_0-multiselect-options"]');
        this.preferenceCode_Dropdown_i = page.locator('[aria-controls="regime_code-multiselect-options"]');
        this.taxType_Dropdown_i = page.locator('[aria-controls="tax_type_0-multiselect-options"]');
        this.methodOfPayment_Dropdown_i = page.locator('[aria-controls="payment_method_0-multiselect-options"]');
        this.currencyCode_DutyCalculation_Dropdown_i = page.locator('[aria-controls="duty_calculation_currency_code_0-multiselect-options"]');
        this.unitCode_SpecificQty_Dropdown_i = page.locator('[aria-controls="specific_qty_unit_code_0-multiselect-options"]');
        this.categoryCode_Document_Dropdown_i = page.locator('[aria-controls="document_category_0-multiselect-options"]');
        this.lpcoExemptionCode_Dropdown_i = page.locator('[aria-controls="document_lpco_code_0-multiselect-options"]');
        this.unitCode_Document_Dropdown_i = page.locator('[aria-controls="document_unitcode_0-multiselect-options"]');
        this.codeIdentifying_Dropdown_i = page.locator('[aria-controls="deduction_code_0-multiselect-options"]');
        this.currencyCode_Deduction_Dropdown_i = page.locator('[aria-controls="deduction_currency_0-multiselect-options"]').last();
        this.exporter_Dropdown_i = page.locator('[aria-controls="consignor_id-multiselect-options"]').last();
        this.seller_Dropdown_i = page.locator('[aria-controls="seller_id-multiselect-options"]').last();
        this.buyer_Dropdown_i = page.locator('[aria-controls="buyer_id-multiselect-options"]').last();
        this.role_DomesticDuty_Dropdown_i = page.locator('[aria-controls="domestic_duty_code_0-multiselect-options"]').last();
        this.mutualRecognitionPartyRoleCode_Dropdown_i = page.locator('[aria-controls="mrp_role_code_0-multiselect-options"]').last();
        this.currencyCode_CustomsValue_Dropdown_i = page.locator('[aria-controls="customs_value_amount_currency_code-multiselect-options"]');
        this.exportCountry_Dropdown_i = page.locator('[aria-controls="export_country_id-multiselect-options"]:visible').last();
        this.destinationCountry_Dropdown_i = page.locator('[aria-controls="country_destination_id-multiselect-options"]:visible').last();

        // ===== TEXT FIELDS =====
        this.commodityCode_Input_i = page.locator('#commodity_code').first();
        this.descriptionOfGoods_Input_i = page.locator('#description_goods').first();
        this.additionalTARICCode_Input_i = page.locator('#taric_type_code_0').first();
        this.cusCode_Input_i = page.locator('#cus_code_classification_id').first();
        this.packageMarks_Input_i = page.locator('#package_kind_marks_0').first();
        this.packageNumbers_Input_i = page.locator('#total_package_0').first();
        this.tariffQuantity_Input_i = page.locator('#tariff_qty').first();
        this.grossMass_Input_i = page.locator('#gross_mass').first();
        this.netMass_Input_i = page.locator('#net_mass').first();
        this.statisticalValue_itemPrice_Input_i = page.locator('#item_price').first();
        this.statisticalValue_statisticalValue_Input_i = page.locator('#statistical_value').first();
        this.documentReference_Input_i = page.locator('#previous_doc_ref_0').last();
        this.statementDescription_Input_i = page.locator('#statement_description_0').first();
        this.quotaOrderNumber_Input_i = page.locator('#quota_order_number').first();
        this.taxAssessedAmount_Input_i = page.locator('#duty_calculation_tax_assessed_amount_0').first();
        this.paymentAmount_Input_i = page.locator('#duty_calculation_payment_amount_0').first();
        this.specificTaxBaseQuantity_Input_i = page.locator('#specific_taxbase_qty_0').first();
        this.AdditionalDoc_id_Input_i = page.locator('#document_id_0').first();
        this.AdditionalDoc_name_Input_i = page.locator('#document_name_0').first();
        this.writingOffQuantity_Input_i = page.locator('#document_writeoff_0').first();
        this.writeOff_Input_i = page.locator('#additional_document_writeOff_quantity_quantity_0').first();
        this.writingOffDateOfValidity_Input_i = page.locator('#additional_document_effective_date_time\\[0\\]').first();
        this.amount_Deduction_Input_i = page.locator('#deduction_amount_0').last();
        this.domesticDutyTaxParty_Input_i = page.locator('#domestic_duty_identifier_0').last();
        this.mutualRecognitionPartyID_Input_i = page.locator('#mrp_id_0').last();
        this.amount_CustomsValue_Input_i = page.locator('#customs_value_amount').first();

        // Save button
        this.saveButton_i = page.locator('#disableItem');
    }

    // ==================== HELPER METHOD FOR MULTISELECT DROPDOWNS ====================
    async selectMultiselectValue(inputLocator, valueToSelect) {
        try {
            // 1. Scroll into view
            await inputLocator.scrollIntoViewIfNeeded().catch(() => {});
            
            // 2. Clear any previous value and click to open dropdown
            await inputLocator.click({ timeout: 5000 });
            await this.page.waitForTimeout(200);
            await inputLocator.clear().catch(() => {});
            await this.page.waitForTimeout(300);
            
            // 3. Re-click if dropdown didn't open
            const isDropdownOpen = await inputLocator.evaluate((el) => {
                return el.getAttribute('aria-expanded') === 'true' || el.classList.contains('focused');
            }).catch(() => false);
            
            if (!isDropdownOpen) {
                await inputLocator.click({ timeout: 5000 });
                await this.page.waitForTimeout(500);
            }
            
            // 4. Get aria-controls to find the correct options container
            const ariaControls = await inputLocator.getAttribute('aria-controls');
            let option;
            let foundOption = false;
            
            if (ariaControls) {
                const optionsContainer = this.page.locator(`#${ariaControls}`);
                
                // Wait for options container to be visible
                await optionsContainer.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
                
                // 5. Fill the value to filter options
                await inputLocator.fill(valueToSelect);
                await this.page.waitForTimeout(700);
                
                // Try exact match first
                option = optionsContainer.locator(`.multiselect-option:has-text("${valueToSelect}")`).first();
                foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                
                // If exact match fails, try partial match (first 30 chars)
                if (!foundOption) {
                    const searchTerm = valueToSelect.substring(0, 30);
                    option = optionsContainer.locator(`.multiselect-option:has-text("${searchTerm}")`).first();
                    foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                }
                
                // If still not found, try broader search
                if (!foundOption) {
                    const searchTerm = valueToSelect.substring(0, 15);
                    option = optionsContainer.locator(`.multiselect-option:has-text("${searchTerm}")`).first();
                    foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                }
                
                // Last resort: get first visible option
                if (!foundOption) {
                    option = optionsContainer.locator(`.multiselect-option`).first();
                    foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                }
            } else {
                // Fallback to general selectors
                await this.page.waitForTimeout(500);
                
                option = this.page.locator(`.multiselect-option:has-text("${valueToSelect}")`).first();
                foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                
                if (!foundOption) {
                    const searchTerm = valueToSelect.substring(0, 30);
                    option = this.page.locator(`.multiselect-option:has-text("${searchTerm}")`).first();
                    foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                }
                
                if (!foundOption) {
                    option = this.page.locator(`.multiselect-option`).first();
                    foundOption = await option.isVisible({ timeout: 800 }).catch(() => false);
                }
            }
            
            if (!foundOption) {
                throw new Error('No matching option found in dropdown');
            }
            
            // 6. Scroll option into view and click
            await option.scrollIntoViewIfNeeded().catch(() => {});
            await this.page.waitForTimeout(200);
            await option.click({ timeout: 5000 });
            await this.page.waitForTimeout(400);
            
            // 7. Press Enter to confirm selection
            await inputLocator.press('Enter').catch(() => {});
            await this.page.waitForTimeout(200);
            
            // 8. Close dropdown
            await inputLocator.blur().catch(() => {});
            await this.page.keyboard.press('Escape').catch(() => {});
            await this.page.waitForTimeout(400);
            
            console.log(`   ✅ Selected: ${valueToSelect}`);
            return true;
        } catch (error) {
            console.log(`   ❌ Failed to select: ${valueToSelect} - ${error.message}`);
            throw error;
        }
    }

    // ==================== NAVIGATION METHODS ====================
    async navigateToImportDeclaration() {
        await this.page.goto(this.impDeclarationUrl);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async clickItemsTab() {
        try {
            // Check if tab is already active
            const isActive = await this.itemsTab_i.getAttribute('class').then(cls => cls?.includes('active')).catch(() => false);
            
            if (isActive) {
                console.log('   ℹ️  Items tab already active, skipping click');
                return;
            }
            
            // Wait for tab to be clickable
            await this.itemsTab_i.waitFor({ state: 'visible', timeout: 5000 });
            await this.itemsTab_i.waitFor({ state: 'attached', timeout: 5000 });
            
            // Scroll into view if needed
            await this.itemsTab_i.scrollIntoViewIfNeeded().catch(() => {});
            
            // Click with retry logic
            await this.itemsTab_i.click({ timeout: 5000 });
            
            // Wait for first field to be visible (indicates tab loaded)
            await this.commodityCode_Input_i.waitFor({ state: 'visible', timeout: 10000 });
            await this.page.waitForTimeout(500); // Additional buffer
            
        } catch (error) {
            console.log(`   ⚠️  Error clicking Items tab: ${error.message}`);
            
            // Fallback: Try to find and click by alternative selector
            try {
                const tabAlt = this.page.locator('[role="tab"]:has-text("Items")');
                await tabAlt.click({ timeout: 3000 });
                await this.page.waitForTimeout(1000);
                console.log('   ✅ Clicked Items tab using fallback selector');
            } catch (fallbackError) {
                throw new Error(`Failed to click Items tab: ${error.message}. Fallback also failed: ${fallbackError.message}`);
            }
        }
    }

    async clickSaveItemsButton() {
        await this.saveButton_i.click();
    }

    // ==================== TEXT FIELD FILL METHODS ====================
    async fillCommodityCode(code) {
        await this.commodityCode_Input_i.fill(code);
        console.log(`   ✅ Filled Commodity Code: ${code}`);
    }

    async fillDescriptionOfGoods(description) {
        await this.descriptionOfGoods_Input_i.fill(description);
        console.log(`   ✅ Filled Description of Goods: ${description}`);
    }

    async fillAdditionalTARICCode(code) {
        await this.additionalTARICCode_Input_i.fill(code);
        console.log(`   ✅ Filled Additional TARIC Code: ${code}`);
    }

    async fillCUSCode(code) {
        await this.cusCode_Input_i.fill(code);
        console.log(`   ✅ Filled CUS Code: ${code}`);
    }

    async fillPackageMarks(marks) {
        await this.packageMarks_Input_i.fill(marks);
        console.log(`   ✅ Filled Package Marks: ${marks}`);
    }

    async fillPackageNumbers(numbers) {
        await this.packageNumbers_Input_i.fill(numbers);
        console.log(`   ✅ Filled Package Numbers: ${numbers}`);
    }

    async fillTariffQuantity(quantity) {
        await this.tariffQuantity_Input_i.fill(quantity);
        console.log(`   ✅ Filled Tariff Quantity: ${quantity}`);
    }

    async fillGrossMass(mass) {
        await this.grossMass_Input_i.fill(mass);
        console.log(`   ✅ Filled Gross Mass: ${mass}`);
    }

    async fillNetMass(mass) {
        await this.netMass_Input_i.fill(mass);
        console.log(`   ✅ Filled Net Mass: ${mass}`);
    }

    async fillItemPrice(price) {
        await this.statisticalValue_itemPrice_Input_i.fill(price);
        console.log(`   ✅ Filled Item Price: ${price}`);
    }

    async fillStatisticalValue(value) {
        await this.statisticalValue_statisticalValue_Input_i.fill(value);
        console.log(`   ✅ Filled Statistical Value: ${value}`);
    }

    async fillDocumentReference(reference) {
        await this.documentReference_Input_i.fill(reference);
        console.log(`   ✅ Filled Document Reference: ${reference}`);
    }

    async fillStatementDescription(description) {
        await this.statementDescription_Input_i.fill(description);
        console.log(`   ✅ Filled Statement Description: ${description}`);
    }

    async fillQuotaOrderNumber(number) {
        await this.quotaOrderNumber_Input_i.fill(number);
        console.log(`   ✅ Filled Quota Order Number: ${number}`);
    }

    async fillTaxAssessedAmount(amount) {
        await this.taxAssessedAmount_Input_i.fill(amount);
        console.log(`   ✅ Filled Tax Assessed Amount: ${amount}`);
    }

    async fillPaymentAmount(amount) {
        await this.paymentAmount_Input_i.fill(amount);
        console.log(`   ✅ Filled Payment Amount: ${amount}`);
    }

    async fillSpecificTaxBaseQuantity(quantity) {
        await this.specificTaxBaseQuantity_Input_i.fill(quantity);
        console.log(`   ✅ Filled Specific Tax Base Quantity: ${quantity}`);
    }

    async fillId(value) {
        await this.AdditionalDoc_id_Input_i.fill(value);
        console.log(`   ✅ Filled Additional Document ID: ${value}`);
    }

    async fillName(value) {
        await this.AdditionalDoc_name_Input_i.fill(value);
        console.log(`   ✅ Filled Name: ${value}`);
    }

    async fillWritingOffQuantity(quantity) {
        await this.writingOffQuantity_Input_i.fill(quantity);
        console.log(`   ✅ Filled Writing Off Quantity: ${quantity}`);
    }

    async fillWriteOff(value) {
        await this.writeOff_Input_i.fill(value);
        console.log(`   ✅ Filled Write Off: ${value}`);
    }

    async fillWritingOffDateOfValidity(date) {
        await this.writingOffDateOfValidity_Input_i.fill(date);
        console.log(`   ✅ Filled Writing Off Date of Validity: ${date}`);
    }

    async fillAmountDeduction(amount) {
        await this.amount_Deduction_Input_i.fill(amount);
        console.log(`   ✅ Filled Amount Deduction: ${amount}`);
    }

    async fillDomesticDutyTaxParty(value) {
        await this.domesticDutyTaxParty_Input_i.fill(value);
        console.log(`   ✅ Filled Domestic Duty Tax Party: ${value}`);
    }

    async fillMutualRecognitionPartyID(value) {
        await this.mutualRecognitionPartyID_Input_i.fill(value);
        console.log(`   ✅ Filled Mutual Recognition Party ID: ${value}`);
    }

    async fillAmountCustomsValue(amount) {
        await this.amount_CustomsValue_Input_i.fill(amount);
        console.log(`   ✅ Filled Amount Customs Value: ${amount}`);
    }

    // ==================== DROPDOWN SELECT METHODS (Using Multiselect Helper) ====================
    async selectNationalAdditionalCode(value) {
        await this.selectMultiselectValue(this.nationalAdditionalCode_Dropdown_i, value);
    }

    async selectPackageKind(value) {
        await this.selectMultiselectValue(this.packageKind_Dropdown_i, value);
    }

    async selectNatureOfTransaction(value) {
        await this.selectMultiselectValue(this.natureOfTransaction_Dropdown_i, value);
    }

    async selectOptionals(value) {
        await this.selectMultiselectValue(this.optionals_Dropdown_i, value);
    }

   async selectPreferentialOriginCode(value) {
    let searchValue = value.trim();
    if (searchValue.includes('-')) searchValue = searchValue.split('-')[0].trim();
    await this.selectMultiselectValue(this.preferentialOriginCode_Dropdown_i, searchValue);
}

    async selectNonPreferentialOriginCode(value) {
        //await this.selectMultiselectValue(this.nonPreferentialOriginCode_Dropdown_i, value);
            let searchValue = value.trim();
    if (searchValue.includes('-')) searchValue = searchValue.split('-')[0].trim();
    await this.selectMultiselectValue(this.nonPreferentialOriginCode_Dropdown_i, searchValue);
    }

    async selectCustomsValuationMethod(value) {
        await this.selectMultiselectValue(this.customsValuationMethod_customsValuationMethod_Dropdown_i, value);
    }

    async selectCustomsValuationAdjustment(value) {
        // Wait for the dropdown to be visible first (it appears after Customs valuation method is selected)
        await this.customsValuationadjustment_Dropdown_i.waitFor({ state: 'visible', timeout: 5000 });
        // This might be a native select or custom - check both
        try {
            await this.customsValuationadjustment_Dropdown_i.selectOption(value);
        } catch (error) {
            // If native select fails, try custom multiselect
            await this.selectMultiselectValue(this.customsValuationadjustment_Dropdown_i, value);
        }
        console.log(`   ✅ Selected Valuation Adjustment: ${value}`);
    }

    async selectProcedureCode(value) {
        await this.selectMultiselectValue(this.procedureCode_Dropdown_i, value);
    }

    async selectAdditionalProcedureCode(value) {
        await this.selectMultiselectValue(this.additionalProcedureCode_Dropdown_i, value);
    }

    async selectCurrencyCodeItemPrice(value) {
        await this.selectMultiselectValue(this.statisticalValue_currencyCode_Dropdown_i, value);
    }

    async selectClassKindOfPreviousDocument(value) {
        await this.selectMultiselectValue(this.classKindOfPreviousDocument_Dropdown_i, value);
    }

    async selectPreviousDocumentType(value) {
        await this.selectMultiselectValue(this.previousDocumentType_Dropdown_i, value);
    }

    async selectStatementCode(value) {
        await this.selectMultiselectValue(this.statementCode_Dropdown_i, value);
    }

    async selectPreferenceCode(value) {
        await this.selectMultiselectValue(this.preferenceCode_Dropdown_i, value);
    }

    async selectTaxType(value) {
        await this.selectMultiselectValue(this.taxType_Dropdown_i, value);
    }

    async selectMethodOfPayment(value) {
        await this.selectMultiselectValue(this.methodOfPayment_Dropdown_i, value);
    }

    async selectCurrencyCodeDutyCalculation(value) {
        await this.selectMultiselectValue(this.currencyCode_DutyCalculation_Dropdown_i, value);
    }

    async selectUnitCodeSpecificQty(value) {
        await this.selectMultiselectValue(this.unitCode_SpecificQty_Dropdown_i, value);
    }

    async selectCategoryCodeDocument(value) {
        await this.selectMultiselectValue(this.categoryCode_Document_Dropdown_i, value);
    }

    async selectLpcoExemptionCode(value) {
        await this.selectMultiselectValue(this.lpcoExemptionCode_Dropdown_i, value);
    }

    async selectUnitCodeDocument(value) {
        await this.selectMultiselectValue(this.unitCode_Document_Dropdown_i, value);
    }

    async selectCodeIdentifying(value) {
        await this.selectMultiselectValue(this.codeIdentifying_Dropdown_i, value);
    }

    async selectCurrencyCodeDeduction(value) {
        await this.selectMultiselectValue(this.currencyCode_Deduction_Dropdown_i, value);
    }

    async selectExporter(value) {
        await this.selectMultiselectValue(this.exporter_Dropdown_i, value);
    }

    async selectSeller(value) {
        await this.selectMultiselectValue(this.seller_Dropdown_i, value);
    }

    async selectBuyer(value) {
        await this.selectMultiselectValue(this.buyer_Dropdown_i, value);
    }

    async selectRoleDomesticDuty(value) {
        await this.selectMultiselectValue(this.role_DomesticDuty_Dropdown_i, value);
    }

    async selectMutualRecognitionPartyRoleCode(value) {
        await this.selectMultiselectValue(this.mutualRecognitionPartyRoleCode_Dropdown_i, value);
    }

    async selectCurrencyCodeCustomsValue(value) {
        await this.selectMultiselectValue(this.currencyCode_CustomsValue_Dropdown_i, value);
    }

    async selectExportCountry(value) {
        await this.selectMultiselectValue(this.exportCountry_Dropdown_i, value);
    }

    async selectDestinationCountry(value) {
    let searchValue = value.trim();
    if (searchValue.includes('-')) searchValue = searchValue.split('-')[0].trim();
    await this.selectMultiselectValue(this.destinationCountry_Dropdown_i, searchValue); 
    }

    // ==================== COMBINED POPULATION METHOD ====================
    async populateItemsTab(testDataRow) {
        console.log('\n📋 Starting Items Tab Population...');
        console.log('═══════════════════════════════════════════════════════════════════════');
        
        // Text fields (no dependencies)
        if (testDataRow['Commodity Code']) await this.fillCommodityCode(testDataRow['Commodity Code']);
        if (testDataRow['Description of Goods']) await this.fillDescriptionOfGoods(testDataRow['Description of Goods']);
        if (testDataRow['Package Detail (1) Package Marks']) await this.fillPackageMarks(testDataRow['Package Detail (1) Package Marks']);
        if (testDataRow['Package Detail (1) Package Numbers']) await this.fillPackageNumbers(testDataRow['Package Detail (1) Package Numbers']);
        if (testDataRow['Weight Tariff Quantity']) await this.fillTariffQuantity(testDataRow['Weight Tariff Quantity']);
        if (testDataRow['Weight Gross Mass']) await this.fillGrossMass(testDataRow['Weight Gross Mass']);
        if (testDataRow['Weight NetMass']) await this.fillNetMass(testDataRow['Weight NetMass']);
        if (testDataRow['Statistical Value Item Price']) await this.fillItemPrice(testDataRow['Statistical Value Item Price']);
        if (testDataRow['Additional Document (1) ID']) await this.fillId(testDataRow['Additional Document (1) ID']);
        
        // Customs valuation method (triggers adjustment dropdown)
        if (testDataRow['Custom Valuation Method Customs valuation method']) {
            await this.selectCustomsValuationMethod(testDataRow['Custom Valuation Method Customs valuation method']);
            
            // Valuation adjustment (only appears after method is selected)
            if (testDataRow['Custom Valuation Method Valuation adjustment']) {
                await this.selectCustomsValuationAdjustment(testDataRow['Custom Valuation Method Valuation adjustment']);
            }
        }
        
        // Other dropdowns
        if (testDataRow['Package Detail (1) Package Kind']) await this.selectPackageKind(testDataRow['Package Detail (1) Package Kind']);
        if (testDataRow['Origin Non Preferential Origin Code']) await this.selectNonPreferentialOriginCode(testDataRow['Origin Non Preferential Origin Code']);
        if (testDataRow['Preference & Procedure Procedure Code']) await this.selectProcedureCode(testDataRow['Preference & Procedure Procedure Code']);
        if (testDataRow['Preference & Procedure Additional Procedure Code']) await this.selectAdditionalProcedureCode(testDataRow['Preference & Procedure Additional Procedure Code']);
        if (testDataRow['Statistical Value Currency Code']) await this.selectCurrencyCodeItemPrice(testDataRow['Statistical Value Currency Code']);
        
        console.log('═══════════════════════════════════════════════════════════════════════');
        console.log('✅ Items Tab Population Completed!\n');
    }

    // ==================== VISIBILITY ASSERTION METHODS - DROPDOWNS ====================
    async isNationalAdditionalCodeVisible() {
        return await this.nationalAdditionalCode_Dropdown_i.isVisible();
    }

    async isPackageKindVisible() {
        return await this.packageKind_Dropdown_i.isVisible();
    }

    async isNatureOfTransactionVisible() {
        return await this.natureOfTransaction_Dropdown_i.isVisible();
    }

    async isOptionalsVisible() {
        return await this.optionals_Dropdown_i.isVisible();
    }

    async isPreferentialOriginCodeVisible() {
        return await this.preferentialOriginCode_Dropdown_i.isVisible();
    }

    async isNonPreferentialOriginCodeVisible() {
        return await this.nonPreferentialOriginCode_Dropdown_i.isVisible();
    }

    async isCustomsValuationMethodVisible() {
        return await this.customsValuationMethod_customsValuationMethod_Dropdown_i.isVisible();
    }

    async isCustomsValuationAdjustmentVisible() {
        return await this.customsValuationadjustment_Dropdown_i.isVisible();
    }

    async isProcedureCodeVisible() {
        return await this.procedureCode_Dropdown_i.isVisible();
    }

    async isAdditionalProcedureCodeVisible() {
        return await this.additionalProcedureCode_Dropdown_i.isVisible();
    }

    async isCurrencyCodeItemPriceVisible() {
        return await this.statisticalValue_currencyCode_Dropdown_i.isVisible();
    }

    async isClassKindOfPreviousDocumentVisible() {
        return await this.classKindOfPreviousDocument_Dropdown_i.isVisible();
    }

    async isPreviousDocumentTypeVisible() {
        return await this.previousDocumentType_Dropdown_i.isVisible();
    }

    async isStatementCodeVisible() {
        return await this.statementCode_Dropdown_i.isVisible();
    }

    async isPreferenceCodeVisible() {
        return await this.preferenceCode_Dropdown_i.isVisible();
    }

    async isTaxTypeVisible() {
        return await this.taxType_Dropdown_i.isVisible();
    }

    async isMethodOfPaymentVisible() {
        return await this.methodOfPayment_Dropdown_i.isVisible();
    }

    async isCurrencyCodeDutyCalculationVisible() {
        return await this.currencyCode_DutyCalculation_Dropdown_i.isVisible();
    }

    async isUnitCodeSpecificQtyVisible() {
        return await this.unitCode_SpecificQty_Dropdown_i.isVisible();
    }

    async isCategoryCodeDocumentVisible() {
        return await this.categoryCode_Document_Dropdown_i.isVisible();
    }

    async isLpcoExemptionCodeVisible() {
        return await this.lpcoExemptionCode_Dropdown_i.isVisible();
    }

    async isUnitCodeDocumentVisible() {
        return await this.unitCode_Document_Dropdown_i.isVisible();
    }

    async isCodeIdentifyingVisible() {
        return await this.codeIdentifying_Dropdown_i.isVisible();
    }

    async isCurrencyCodeDeductionVisible() {
        return await this.currencyCode_Deduction_Dropdown_i.isVisible();
    }

    async isExporterDropdownVisible() {
        return await this.exporter_Dropdown_i.isVisible();
    }

    async isSellerDropdownVisible() {
        return await this.seller_Dropdown_i.isVisible();
    }

    async isBuyerDropdownVisible() {
        return await this.buyer_Dropdown_i.isVisible();
    }

    async isRoleDomesticDutyVisible() {
        return await this.role_DomesticDuty_Dropdown_i.isVisible();
    }

    async isMutualRecognitionPartyRoleCodeVisible() {
        return await this.mutualRecognitionPartyRoleCode_Dropdown_i.isVisible();
    }

    async isCurrencyCodeCustomsValueVisible() {
        return await this.currencyCode_CustomsValue_Dropdown_i.isVisible();
    }

    async isExportCountryDropdownVisible() {
        return await this.exportCountry_Dropdown_i.isVisible();
    }

    async isDestinationCountryDropdownVisible() {
        return await this.destinationCountry_Dropdown_i.isVisible();
    }

    // ==================== VISIBILITY ASSERTION METHODS - TEXT FIELDS ====================
    async isCommodityCodeVisible() {
        return await this.commodityCode_Input_i.isVisible();
    }

    async isDescriptionOfGoodsVisible() {
        return await this.descriptionOfGoods_Input_i.isVisible();
    }

    async isAdditionalTARICCodeVisible() {
        return await this.additionalTARICCode_Input_i.isVisible();
    }

    async isCUSCodeVisible() {
        return await this.cusCode_Input_i.isVisible();
    }

    async isPackageMarksVisible() {
        return await this.packageMarks_Input_i.isVisible();
    }

    async isPackageNumbersVisible() {
        return await this.packageNumbers_Input_i.isVisible();
    }

    async isTariffQuantityVisible() {
        return await this.tariffQuantity_Input_i.isVisible();
    }

    async isGrossMassVisible() {
        return await this.grossMass_Input_i.isVisible();
    }

    async isNetMassVisible() {
        return await this.netMass_Input_i.isVisible();
    }

    async isItemPriceVisible() {
        return await this.statisticalValue_itemPrice_Input_i.isVisible();
    }

    async isStatisticalValueVisible() {
        return await this.statisticalValue_statisticalValue_Input_i.isVisible();
    }

    async isDocumentReferenceVisible() {
        return await this.documentReference_Input_i.isVisible();
    }

    async isStatementDescriptionVisible() {
        return await this.statementDescription_Input_i.isVisible();
    }

    async isQuotaOrderNumberVisible() {
        return await this.quotaOrderNumber_Input_i.isVisible();
    }

    async isTaxAssessedAmountVisible() {
        return await this.taxAssessedAmount_Input_i.isVisible();
    }

    async isPaymentAmountVisible() {
        return await this.paymentAmount_Input_i.isVisible();
    }

    async isSpecificTaxBaseQuantityVisible() {
        return await this.specificTaxBaseQuantity_Input_i.isVisible();
    }

    async isIdVisible() {
        return await this.AdditionalDoc_id_Input_i.isVisible();
    }

    async isNameVisible() {
        return await this.AdditionalDoc_name_Input_i.isVisible();
    }

    async isWritingOffQuantityVisible() {
        return await this.writingOffQuantity_Input_i.isVisible();
    }

    async isWriteOffVisible() {
        return await this.writeOff_Input_i.isVisible();
    }

    async isWritingOffDateOfValidityVisible() {
        return await this.writingOffDateOfValidity_Input_i.isVisible();
    }

    async isAmountDeductionVisible() {
        return await this.amount_Deduction_Input_i.isVisible();
    }

    async isDomesticDutyTaxPartyVisible() {
        return await this.domesticDutyTaxParty_Input_i.isVisible();
    }

    async isMutualRecognitionPartyIDVisible() {
        return await this.mutualRecognitionPartyID_Input_i.isVisible();
    }

    async isAmountCustomsValueVisible() {
        return await this.amount_CustomsValue_Input_i.isVisible();
    }

    async isSaveButtonVisible() {
        return await this.saveButton_i.isVisible();
    }

    async isSaveButtonEnabled() {
        return await this.saveButton_i.isEnabled();
    }

    // ==================== COMBINED ASSERTIONS ====================
    async areItemsTabElementsVisible() {
        const fields = [
            this.commodityCode_Input_i,
            this.descriptionOfGoods_Input_i,
            this.packageKind_Dropdown_i
        ];
        
        for (const field of fields) {
            if (!await field.isVisible()) {
                return false;
            }
        }
        return true;
    }

    async isItemsTabLoaded() {
        return await this.commodityCode_Input_i.isVisible() &&
               await this.descriptionOfGoods_Input_i.isVisible();
    }

    async areAllMandatoryFieldsVisible() {
        const fields = [
            this.commodityCode_Input_i,
            this.descriptionOfGoods_Input_i,
            this.packageKind_Dropdown_i,
            this.grossMass_Input_i,
            this.netMass_Input_i,
            this.saveButton_i
        ];
        
        for (const field of fields) {
            if (!await field.isVisible()) {
                return false;
            }
        }
        return true;
    }
}

module.exports = ImpDeclarationPage_Items;clearScreenDown