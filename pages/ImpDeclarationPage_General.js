const BasePage = require('./BasePage');
const testData = require('../config/testData');

class ImpDeclarationPage_General extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.impDeclarationUrl = testData.urls.cdsImportDeclaration;
        
        // Buttons
        this.importDeclaration_General_SaveAndClose_Btn_g = page.getByRole('button', { name: /Save.*Close/i });
        // Avoid Merge Template button (has bg-white text-dark classes)
       // this.mergeTemplate_Btn_g = page.locator('button.btn.btn-blue-bg.mb-3.mr-3.box-number.bg-white.text-dark');
        
        // Alternative selector excluding Merge Template
      //  this.importDeclaration_General_SaveAndClose_Btn_Alt = page.locator('button.btn.btn-blue-bg.mb-3.mr-3.box-number:not(.bg-white)');														   
        this.importDeclaration_General_SaveAndClose_Btn_Name = "Save & Close";
        
        // ===== MULTISELECT DROPDOWNS =====
        this.declarationCategory_Dropdown_g = page.locator('[aria-controls="declaration_category-multiselect-options"]');
        this.typeOfDeclaration_Dropdown_g = page.locator('[aria-controls="declaration_type-multiselect-options"]');
        this.badgeID_Dropdown_g = page.locator('[aria-controls="badge_id-multiselect-options"]');
        this.currencyCode_DeclarationDetails_Dropdown_g = page.locator('[aria-controls="invoice_amount_currency_code-multiselect-options"]');
        this.importer_Dropdown_g = page.locator('[aria-controls="multiselect-options"]:visible').first();
        this.exporter_Dropdown_g = page.locator('[aria-controls="consignor_id-multiselect-options"]:visible').first();
        this.seller_Dropdown_g = page.locator('[aria-controls="seller_id-multiselect-options"]:visible').first();
        this.declarant_Dropdown_g = page.locator('[aria-controls="declarant_id-multiselect-options"]:visible');
        this.representative_Dropdown_g = page.locator('[aria-controls="representative-multiselect-options"]:visible');
        this.buyer_Dropdown_g = page.locator('[aria-controls="buyer_id-multiselect-options"]:visible').first();
        this.typeOfRepresentation_Dropdown_g = page.locator('[aria-controls="type_representation-multiselect-options"]:visible');
        this.authorisationCategory_Dropdown_g = page.locator('[aria-controls="authorisation_category_0-multiselect-options"]');
        this.roleCode_Dropdown_g = page.locator('[aria-controls="mrp_role_code_0-multiselect-options"]').first();
        this.exportCountry_Dropdown_g = page.locator('[aria-controls="export_country_id-multiselect-options"]').first();
        this.countryOfDestination_Dropdown_g = page.locator('[aria-controls="country_destination_id-multiselect-options"]').first();
        this.nationalityOfActiveMeansOfTransport_Dropdown_g = page.locator('[aria-controls="border_reg_nationality_code-multiselect-options"]');
        this.inlandTransportMode_Dropdown_g = page.locator('[aria-controls="arrival_mode_code-multiselect-options"]');
        this.arrivalTransportType_Dropdown_g = page.locator('[aria-controls="arrival_indentification_typecode-multiselect-options"]');
        this.modeOfTransportAtBorder_Dropdown_g = page.locator('[aria-controls="border_method_code-multiselect-options"]');
        this.typeOfLocation_Dropdown_g = page.locator('[aria-controls="goods_location_type-multiselect-options"]');
        this.typeOfAddress_Dropdown_g = page.locator('[aria-controls="goods_address_type-multiselect-options"]');
        this.country_GoodsLocation_Dropdown_g = page.locator('[aria-controls="goods_country_code-multiselect-options"]');
        this.categoryCode_Dropdown_g = page.locator('[aria-controls="previous_doc_kind_0-multiselect-options"]');
        this.categoryType_Dropdown_g = page.locator('[aria-controls="previous_doc_type_0-multiselect-options"]');
        this.currencyCode_AdditionDeduction_0_Dropdown_g = page.locator('[aria-controls="deduction_currency_0-multiselect-options"]');
        this.currencyCode_AdditionDeduction_1_Dropdown_g = page.locator('[aria-controls="deduction_currency_1-multiselect-options"]');
        this.currencyCode_AdditionDeduction_2_Dropdown_g = page.locator('[aria-controls="deduction_currency_2-multiselect-options"]');
        this.supervisingOffice_Dropdown_g = page.locator('[aria-controls="supervising_office-multiselect-options"]');
        this.customOfficeOfPresentation_Dropdown_g = page.locator('[aria-controls="multiselect-options"]:visible').last();
        this.warehouseTypes_Dropdown_g = page.locator('[aria-controls="warehouse_types-multiselect-options"]:visible');
        this.role_OtherDetails_Dropdown_g = page.locator('[aria-controls="domestic_duty_code_0-multiselect-options"]:visible').first();
        this.currencyCode_FreightCharge_Dropdown_g = page.locator('[aria-controls="freight_charge_currency-multiselect-options"]');
        this.guaranteeType_Dropdown_g = page.locator('[aria-controls="code0-multiselect-options"]');
        this.currencyCode_Guarantee_Dropdown_g = page.locator('[aria-controls="currency_code[0]-multiselect-options"]');
        
        // CRITICAL: Fields that exist on BOTH tabs
        this.natureOfTransaction_Dropdown_g = page.locator('[aria-controls="transaction_nature_code-multiselect-options"]:visible').first();
        this.optionals_Dropdown_g = page.locator('[aria-controls="additional_transaction_nature_code-multiselect-options"]:visible').first();
        this.tradeTerms_Dropdown_g = page.locator('[aria-controls="trade_terms_code-multiselect-options"]:visible');

        // ===== SELECT DROPDOWNS (Standard HTML) =====
        this.isTransportedInContainer_Dropdown_g = page.locator('#is_containered');
        this.gvmsAICode_Dropdown_g = page.locator('#statement_code');
        this.primaryDefermentAccount_Dropdown_g = page.locator('#first_deferment_account\\[0\\]');
        this.secondaryDefermentAccount_Dropdown_g = page.locator('#first_deferment_account\\[1\\]');
        
        // ===== TEXT FIELDS =====
        this.acceptanceDatetime_Input_g = page.locator('#accept_datetime').first();
        this.ucn_Input_g = page.locator('#UCN').first();
        this.traderReferenceNumber_Input_g = page.locator('#trade_ref_no').first();
        this.internalJobReference_Input_g = page.locator('#internal_job_reference').first();
        this.totalAmount_Input_g = page.locator('#invoice_amount').first();
        this.totalPackages_Input_g = page.locator('#total_package').first();
        this.totalGrossMass_Input_g = page.locator('#total_gross_mass').first();
        this.totalNetMass_Input_g = page.locator('#total_net_mass').first();
        this.authorisationIdentifier_Input_g = page.locator('#authorisation_identifier_0').first();
        this.mutualRecognitionParty_Input_g = page.locator('#mrp_id_0').first();
        this.arrivalTransportID_Input_g = page.locator('#arrival_identifier').first();
        this.loadingLocationID_Input_g = page.locator('#loading_location_id').first();
        // Name of Place - Dynamic field (TEXT initially, DROPDOWN after Type of Address selected)
        this.nameOfThePlace_Text_g = page.locator('input.form-control[name="goods_location_place"][type="text"]:visible').first();
        this.nameOfThePlace_Dropdown_g = page.locator('[aria-controls="goods_location_place-multiselect-options"]:visible');
        this.goodsLocationAdditionalIdentifier_Input_g = page.locator('#goods_location_id').first();
        this.gvmsAICodeValue_Input_g = page.locator('#statement_description').first();
        this.containerID_Input_g = page.locator('#transport_equipment_id_0').first();
        this.documentReference_Input_g = page.locator('#previous_doc_ref_0').first();
        this.amount_AdditionDeduction_0_Input_g = page.locator('#deduction_amount_0').first();
        this.amount_AdditionDeduction_1_Input_g = page.locator('#deduction_amount_1').first();
        this.amount_AdditionDeduction_2_Input_g = page.locator('#deduction_amount_2').first();
        this.exchangeRate_Input_g = page.locator('#exchange_rate').first();
        this.warehouseIdentifier_Input_g = page.locator('#warehouse_id').first();
        this.domesticDutyTaxParty_Input_g = page.locator('#domestic_duty_identifier_0').first();
        this.freightChargeAmount_Input_g = page.locator('#freight_charge_amount').first();
        this.grn_Input_g = page.locator('#grn\\[0\\]').first();
        this.guaranteeID_Input_g = page.locator('#guarantee_id\\[0\\]').first();
        this.accessCode_Input_g = page.locator('#access_code\\[0\\]').first();
        this.customsOfficeOfGuarantee_Input_g = page.locator('#customs_office_guarantee\\[0\\]').first();
        this.amountOfImportDutyAndOtherCharges_Input_g = page.locator('#duty_amount\\[0\\]').first();
    }

    // ==================== NAVIGATION METHODS ====================
    async navigateToImportDeclaration() {
        await this.page.goto(this.impDeclarationUrl);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    // ==================== BUTTON ACTIONS ====================
    async clickImportDeclarationSaveAndClose() {
        await this.clickWithFallback([
            this.importDeclaration_General_SaveAndClose_Btn_g,
            'button:has-text("Save & Close")',
            'button:has-text("Save and Close")',
            'button:has-text("Save")'
        ]);
    }

    // ==================== HELPER METHOD FOR MULTISELECT DROPDOWNS ====================
    /**
     * Helper method to interact with custom multiselect dropdowns
     * @param {import('@playwright/test').Locator} locator - The multiselect input locator
     * @param {string} value - The value to select
     */
    async selectFromMultiselectDropdown(locator, value) {
        // Ensure field is in viewport (critical for fields at bottom of page)
        try {
            await locator.scrollIntoViewIfNeeded({ timeout: 5000 });
        } catch (e) {
            // Continue if scroll fails
        }
        
        await locator.click();
        await locator.fill(value);
        await this.page.waitForTimeout(300); // Quick wait for filtering
        
        // Press Enter to select the filtered result
        await locator.press('Enter');
        await this.page.waitForTimeout(200); // Wait for selection to register
        
        // Blur to release focus and allow moving to next field
        await locator.blur();
    }

    // ==================== TEXT FIELD FILL METHODS ====================
    async fillAcceptanceDatetime(datetime) {
        await this.acceptanceDatetime_Input_g.fill(datetime);
    }

    async fillUCN(ucn) {
        await this.ucn_Input_g.fill(ucn);
    }

    async fillTraderReferenceNumber(refNumber) {
        await this.traderReferenceNumber_Input_g.fill(refNumber);
    }

    async fillInternalJobReference(jobRef) {
        await this.internalJobReference_Input_g.fill(jobRef);
    }

    async fillTotalAmount(amount) {
        await this.totalAmount_Input_g.fill(amount);
    }

    async fillTotalPackages(packages) {
        await this.totalPackages_Input_g.fill(packages);
    }

    async fillTotalGrossMass(mass) {
        await this.totalGrossMass_Input_g.fill(mass);
    }

    async fillTotalNetMass(mass) {
        await this.totalNetMass_Input_g.fill(mass);
    }

    async fillAuthorisationIdentifier(value) {
        await this.authorisationIdentifier_Input_g.fill(value);
    }

    async fillMutualRecognitionParty(value) {
        await this.mutualRecognitionParty_Input_g.fill(value);
    }

    async fillArrivalTransportID(value) {
        await this.arrivalTransportID_Input_g.fill(value);
    }

    async fillLoadingLocationID(value) {
        await this.loadingLocationID_Input_g.fill(value);
    }

    async fillNameOfThePlace(value) {
        // Wait for Type of Address field to complete (allows field transformation)
        await this.page.waitForTimeout(1000);
        
        // Detect if field has transformed to dropdown or is still text input
        const isDropdown = await this.nameOfThePlace_Dropdown_g.isVisible().catch(() => false);
        
        if (isDropdown) {
            console.log('   → Name of Place detected as DROPDOWN');
            await this.selectFromMultiselectDropdown(this.nameOfThePlace_Dropdown_g, value);
        } else {
            console.log('   → Name of Place detected as TEXT INPUT');
            const inputLocator = await this.getVisibleLocator([
                this.nameOfThePlace_Text_g,
                'input.form-control[name="goods_location_place"][type="text"]:visible',
            ]);
            await inputLocator.click();
            await inputLocator.fill(value);
            await this.page.waitForTimeout(500);
            
            // Try to select from autocomplete if it appears
            try {
                const autocompleteOption = this.page.locator('.multiselect-option:visible, li:visible').filter({ hasText: value }).first();
                if (await autocompleteOption.count() > 0) {
                    await autocompleteOption.click();
                    return;
                }
            } catch (e) {
                // No autocomplete, press Enter
            }
            
            await this.nameOfThePlace_Text_g.press('Enter');
        }
    }

    async fillGoodsLocationAdditionalIdentifier(value) {
        await this.goodsLocationAdditionalIdentifier_Input_g.fill(value);
    }

    async fillGvmsAICodeValue(value) {
        await this.gvmsAICodeValue_Input_g.fill(value);
    }

    async fillContainerID(value) {
        await this.containerID_Input_g.fill(value);
    }

    async fillDocumentReference(value) {
        await this.documentReference_Input_g.fill(value);
    }

    async fillAmountAdditionDeduction0(value) {
        await this.amount_AdditionDeduction_0_Input_g.fill(value);
    }

    async fillAmountAdditionDeduction1(value) {
        await this.amount_AdditionDeduction_1_Input_g.fill(value);
    }

    async fillAmountAdditionDeduction2(value) {
        await this.amount_AdditionDeduction_2_Input_g.fill(value);
    }

    async fillExchangeRate(value) {
        await this.exchangeRate_Input_g.fill(value);
    }

    async fillWarehouseIdentifier(value) {
        await this.warehouseIdentifier_Input_g.fill(value);
    }

    async fillDomesticDutyTaxParty(value) {
        await this.domesticDutyTaxParty_Input_g.fill(value);
    }

    async fillFreightChargeAmount(value) {
        await this.freightChargeAmount_Input_g.fill(value);
    }

    async fillGrn(value) {
        await this.grn_Input_g.fill(value);
    }

    async fillGuaranteeID(value) {
        await this.guaranteeID_Input_g.fill(value);
    }

    async fillAccessCode(value) {
        await this.accessCode_Input_g.fill(value);
    }

    async fillCustomsOfficeOfGuarantee(value) {
        await this.customsOfficeOfGuarantee_Input_g.fill(value);
    }

    async fillAmountOfImportDutyAndOtherCharges(value) {
        await this.amountOfImportDutyAndOtherCharges_Input_g.fill(value);
    }

    // ==================== DROPDOWN SELECT METHODS (Multiselect) ====================
    async selectDeclarationCategory(value) {
        await this.selectFromMultiselectDropdown(this.declarationCategory_Dropdown_g, value);
    }

    async selectTypeOfDeclaration(value) {
        await this.selectFromMultiselectDropdown(this.typeOfDeclaration_Dropdown_g, value);
    }

    async selectBadgeID(value) {
        await this.selectFromMultiselectDropdown(this.badgeID_Dropdown_g, value);
    }

    async selectCurrencyCodeDeclarationDetails(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_DeclarationDetails_Dropdown_g, value);
    }

    async selectImporter(value) {
        // Extract name/code from "Hassan khalid - GB55" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.importer_Dropdown_g, searchValue);
    }

    async selectExporter(value) {
        // Extract name from "Whitworth Bros Ltd - GB250456912000" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.exporter_Dropdown_g, searchValue);
    }

    async selectSeller(value) {
        await this.selectFromMultiselectDropdown(this.seller_Dropdown_g, value);
    }

    async selectDeclarant(value) {
        await this.selectFromMultiselectDropdown(this.declarant_Dropdown_g, value);
    }

    async selectRepresentative(value) {
        await this.selectFromMultiselectDropdown(this.representative_Dropdown_g, value);
    }

    async selectBuyer(value) {
        await this.selectFromMultiselectDropdown(this.buyer_Dropdown_g, value);
    }

    async selectTypeOfRepresentation(value) {
        await this.selectFromMultiselectDropdown(this.typeOfRepresentation_Dropdown_g, value);
    }

    async selectAuthorisationCategory(value) {
        await this.selectFromMultiselectDropdown(this.authorisationCategory_Dropdown_g, value);
    }

    async selectRoleCode(value) {
        await this.selectFromMultiselectDropdown(this.roleCode_Dropdown_g, value);
    }

    async selectExportCountry(value) {
        // Extract code from "CN-CHINA" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.exportCountry_Dropdown_g, searchValue);
    }

    async selectCountryOfDestination(value) {
        // Extract code from country format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.countryOfDestination_Dropdown_g, searchValue);
    }

    async selectNationalityOfActiveMeansOfTransport(value) {
        // Extract code from "CN-CHINA" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.nationalityOfActiveMeansOfTransport_Dropdown_g, searchValue);
    }

    async selectInlandTransportMode(value) {
        // Extract code from "1-Maritime transport" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.inlandTransportMode_Dropdown_g, searchValue);
    }

    async selectArrivalTransportType(value) {
        // Extract code from "11-Name of the sea-going vessel" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.arrivalTransportType_Dropdown_g, searchValue);
    }

    async selectModeOfTransportAtBorder(value) {
        // Extract code from "1-Maritime transport" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.modeOfTransportAtBorder_Dropdown_g, searchValue);
    }

    async selectTypeOfLocation(value) {
        // Extract code from "A - Designated loc." format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.typeOfLocation_Dropdown_g, searchValue);
    }

    async selectTypeOfAddress(value) {
        // Extract code from "U - UN/LOCODE" format
        const searchValue = value.includes('-') ? value.split('-')[0].trim() : value;
        await this.selectFromMultiselectDropdown(this.typeOfAddress_Dropdown_g, searchValue);
    }

    async selectCountryGoodsLocation(value) {
        await this.selectFromMultiselectDropdown(this.country_GoodsLocation_Dropdown_g, value);
    }

    async selectCategoryCode(value) {
        await this.selectFromMultiselectDropdown(this.categoryCode_Dropdown_g, value);
    }

    async selectCategoryType(value) {
        await this.selectFromMultiselectDropdown(this.categoryType_Dropdown_g, value);
    }

    async selectCurrencyCodeAdditionDeduction0(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_AdditionDeduction_0_Dropdown_g, value);
    }

    async selectCurrencyCodeAdditionDeduction1(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_AdditionDeduction_1_Dropdown_g, value);
    }

    async selectCurrencyCodeAdditionDeduction2(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_AdditionDeduction_2_Dropdown_g, value);
    }

    async selectSupervisingOffice(value) {
        await this.selectFromMultiselectDropdown(this.supervisingOffice_Dropdown_g, value);
    }

    async selectCustomOfficeOfPresentation(value) {
        await this.selectFromMultiselectDropdown(this.customOfficeOfPresentation_Dropdown_g, value);
    }

    async selectWarehouseTypes(value) {
        await this.selectFromMultiselectDropdown(this.warehouseTypes_Dropdown_g, value);
    }

    async selectRoleOtherDetails(value) {
        await this.selectFromMultiselectDropdown(this.role_OtherDetails_Dropdown_g, value);
    }

    async selectCurrencyCodeFreightCharge(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_FreightCharge_Dropdown_g, value);
    }

    async selectGuaranteeType(value) {
        await this.selectFromMultiselectDropdown(this.guaranteeType_Dropdown_g, value);
    }

    async selectCurrencyCodeGuarantee(value) {
        await this.selectFromMultiselectDropdown(this.currencyCode_Guarantee_Dropdown_g, value);
    }

    // ===== FIELDS THAT EXIST ON BOTH TABS =====
    async selectNatureOfTransaction(value) {
        // Scroll field into view first (field may be at bottom of page)
        await this.natureOfTransaction_Dropdown_g.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(300);
        
        // Extract just the code part if value is long (e.g., "1-Long description..." → "1")
        let searchValue = value;
        if (value.includes('-')) {
            searchValue = value.split('-')[0].trim(); // Use just the code part
        }
        
        console.log(`   → Nature of Transaction: searching with "${searchValue}"`);
        
        await this.selectFromMultiselectDropdown(this.natureOfTransaction_Dropdown_g, searchValue);
    }

    async selectOptionals(value) {
        // Extract just the code part if value is long (e.g., "A-Long description..." → "A")
        let searchValue = value;
        if (value.includes('-')) {
            searchValue = value.split('-')[0].trim();
        }
        
        await this.selectFromMultiselectDropdown(this.optionals_Dropdown_g, searchValue);
    }

    async selectTradeTerms(value) {
        // Extract just the code part if value is long
        let searchValue = value;
        if (value.includes('-')) {
            searchValue = value.split('-')[0].trim();
        }
        
        await this.selectFromMultiselectDropdown(this.tradeTerms_Dropdown_g, searchValue);
    }

    // ==================== STANDARD SELECT DROPDOWNS ====================
    async selectIsTransportedInContainer(value) {
        // Extract code from "No - Goods are not transported in containers" format
        let searchValue = value;
        if (value.toLowerCase().startsWith('no')) {
            searchValue = '0'; // Standard value for No
        } else if (value.toLowerCase().startsWith('yes')) {
            searchValue = '1'; // Standard value for Yes
        }
        
        await this.isTransportedInContainer_Dropdown_g.selectOption(searchValue);
    }

    async selectGvmsAICode(value) {
        await this.gvmsAICode_Dropdown_g.selectOption(value);
    }

    async selectPrimaryDefermentAccount(value) {
        await this.primaryDefermentAccount_Dropdown_g.selectOption(value);
    }

    async selectSecondaryDefermentAccount(value) {
        await this.secondaryDefermentAccount_Dropdown_g.selectOption(value);
    }

    // ==================== VISIBILITY ASSERTION METHODS ====================
    async isDeclarationCategoryVisible() {
        return await this.declarationCategory_Dropdown_g.isVisible();
    }

    async isTypeOfDeclarationVisible() {
        return await this.typeOfDeclaration_Dropdown_g.isVisible();
    }

    async isImporterDropdownVisible() {
        return await this.importer_Dropdown_g.isVisible();
    }

    async isExporterDropdownVisible() {
        return await this.exporter_Dropdown_g.isVisible();
    }

    async isSellerDropdownVisible() {
        return await this.seller_Dropdown_g.isVisible();
    }

    async isDeclarantDropdownVisible() {
        return await this.declarant_Dropdown_g.isVisible();
    }

    async isRepresentativeDropdownVisible() {
        return await this.representative_Dropdown_g.isVisible();
    }

    async isBuyerDropdownVisible() {
        return await this.buyer_Dropdown_g.isVisible();
    }

    async isCountryDropdownVisible() {
        return await this.country_GoodsLocation_Dropdown_g.isVisible();
    }

    async isExportCountryDropdownVisible() {
        return await this.exportCountry_Dropdown_g.isVisible();
    }

    async isCountryOfDestinationDropdownVisible() {
        return await this.countryOfDestination_Dropdown_g.isVisible();
    }

    async isNatureOfTransactionVisible() {
        return await this.natureOfTransaction_Dropdown_g.isVisible();
    }

    async isOptionalsVisible() {
        return await this.optionals_Dropdown_g.isVisible();
    }

    async isTradeTermsVisible() {
        return await this.tradeTerms_Dropdown_g.isVisible();
    }

    async isBadgeIDVisible() {
        return await this.badgeID_Dropdown_g.isVisible();
    }

    async isUCNVisible() {
        return await this.ucn_Input_g.isVisible();
    }

    async isTraderReferenceNumberVisible() {
        return await this.traderReferenceNumber_Input_g.isVisible();
    }

    async isInternalJobReferenceVisible() {
        return await this.internalJobReference_Input_g.isVisible();
    }

    async isTotalAmountVisible() {
        return await this.totalAmount_Input_g.isVisible();
    }

    async isTotalPackagesVisible() {
        return await this.totalPackages_Input_g.isVisible();
    }

    async isTotalGrossMassVisible() {
        return await this.totalGrossMass_Input_g.isVisible();
    }

    async isTotalNetMassVisible() {
        return await this.totalNetMass_Input_g.isVisible();
    }

    async isAcceptanceDatetimeVisible() {
        return await this.acceptanceDatetime_Input_g.isVisible();
    }

    async isSaveAndCloseButtonVisible() {
        return await this.importDeclaration_General_SaveAndClose_Btn_g.isVisible();
    }

    async isSaveAndCloseButtonEnabled() {
        return await this.importDeclaration_General_SaveAndClose_Btn_g.isEnabled();
    }

    // ==================== COMBINED ASSERTIONS ====================
    async areAllMandatoryFieldsVisible() {
        const fields = [
            this.declarationCategory_Dropdown_g,
            this.typeOfDeclaration_Dropdown_g,
            this.importer_Dropdown_g,
            this.importDeclaration_General_SaveAndClose_Btn_g
        ];
        
        for (const field of fields) {
            if (!await field.isVisible()) {
                return false;
            }
        }
        return true;
    }

    async isPageLoaded() {
        return await this.declarationCategory_Dropdown_g.isVisible() &&
               await this.importDeclaration_General_SaveAndClose_Btn_g.isVisible();
    }
}

module.exports = ImpDeclarationPage_General;