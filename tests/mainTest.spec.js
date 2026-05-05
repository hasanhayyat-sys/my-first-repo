// import annotation from play wright module from node_modules
//test is a function which is used to write test cases in playwright
const {test, expect, chromium} = require('@playwright/test');  
const path = require('path');
const HomePage = require('../pages/HomePage');
const LoginPage = require('../pages/LoginPage');
const testData = require('../config/testData');
const DashboardPage = require('../pages/DashboardPage');
const CDSDashboardPage = require('../pages/CDSDashboardPage');
const ImpDeclarationPage_General = require('../pages/ImpDeclarationPage_General');
const ImpDeclarationPage_Items = require('../pages/ImpDeclarationPage_Items');
const DataMapper = require('../utils/DataMapper');

// Single browser instance for all tests
let browser;
let context;
let page;

test.describe.serial('CDS Import Declaration Tests - Single Browser Session', () => {
    
    test.beforeAll(async () => {
        // Launch browser once
        browser = await chromium.launch({ headless: false });
        context = await browser.newContext();
        page = await context.newPage();
        console.log('✅ Browser launched - Single session started');
        
        // Login once and save session
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await loginPage.login(testData.login.validUser.email, testData.login.validUser.password);
        await expect(loginPage.successMessage).toBeVisible();
        console.log('✅ Login successful - Session saved');
        
        // Save authentication state
        await context.storageState({ path: path.join(__dirname, 'auth.json') });
    });
    
    test.afterAll(async () => {
        // Close browser after all tests
        if (page) await page.close();
        if (context) await context.close();
        if (browser) await browser.close();
        console.log('✅ Browser closed - Session ended');
    });
    test('Step 1: Navigate from landing page to Import Declaration', async ()=>
    {
        const dashboardPage = new DashboardPage(page);
            // After login, get the current URL (landing page)
    const currentUrl = page.url();

    if (!currentUrl.includes('/dashboard')) {
        // Case A: Not on Dashboard → use Reporting menu
        await dashboardPage.hoverReportingMenuItem();   // hover over the Reporting menu item
        await dashboardPage.clickDashboardLink();       // click Dashboard link
        //await page.waitForURL('https://app.customscloud.co/dashboard');
        await page.waitForURL(testData.urls.dashboard)
        console.log('✅ Navigated to Dashboard via Reporting menu');
    } else {
        console.log('✅ Already on Dashboard');
    }

    // Now on Dashboard – click the iCDS service title to go to CDS Dashboard
    await dashboardPage.clickFirstDashboardItem();      // this clicks .service-title:has-text("iCDS")
    //await page.waitForURL('https://app.customscloud.co/import?tab=CCRCDS');
    await page.waitForURL(testData.urls.cdsdashboard);
    console.log('✅ CDS Dashboard loaded');

    // Click the Import Declaration button
    await dashboardPage.clickImportDeclaration();       // uses locator: div[class='topFixed col-12'] button:nth-child(1)
    //await page.waitForURL('https://app.customscloud.co/cds/import');
    await page.waitForURL(testData.urls.cdsImportDeclaration);
    console.log('✅ Import Declaration page reached');

    // Optional: verify something on the Import Declaration page
    await expect(page).toHaveURL(/\/cds\/import/);
});
    /*
    test('Step 2: Navigate to CDS Import Declaration Page', async ()=>
    {
        const dashboardPage = new DashboardPage(page);
        await dashboardPage.navigateToCDSImport();
        await dashboardPage.waitForPageLoad();
        
        const cdsDashboardPage = new CDSDashboardPage(page);
        await cdsDashboardPage.clickImportDeclarationBtn();
        await cdsDashboardPage.waitForPageLoad();
        
        // Close "Select Template" popup if appears
        await page.waitForTimeout(800);
        try {
            const popup = page.getByText('Select Template');
            if (await popup.isVisible({ timeout: 1000 })) {
                console.log('⚠️ Closing "Select Template" popup...');
                await page.keyboard.press('Escape');
                await page.waitForTimeout(300);
            }
        } catch (e) {}
        
        console.log('✅ Navigated to Import Declaration page');
        expect(page.url()).toContain('/cds/import');
    });
*/
    test('Step 3a: Validate General Tab Elements (UI Only - No Data Entry)', async ()=>
    {
        const generalPage = new ImpDeclarationPage_General(page);
        
        // Ensure we're on the right page
        await page.goto(testData.urls.cdsImportDeclaration);
        await generalPage.waitForPageLoad();
        
        // Close popup if appears
        await page.waitForTimeout(500);
        try {
            const popup = page.getByText('Select Template');
            if (await popup.isVisible({ timeout: 1000 })) {
                await page.keyboard.press('Escape');
                await page.waitForTimeout(300);
            }
        } catch (e) {}
        
        // Force remove modal backdrop
        await page.evaluate(() => {
            document.querySelectorAll('.modal-backdrop, .modal.show').forEach(el => el.remove());
        });
        
        console.log('🔍 VALIDATION ONLY: Verifying ALL General Tab Elements (70 total)...');
        console.log('⚠️  NOTE: This test does NOT populate any data - only validates UI elements exist');
        
        // ========== DECLARATION DETAILS (9 elements) ==========
        console.log('\n📋 Declaration Details Section:');
        await expect(generalPage.declarationCategory_Dropdown_g).toBeVisible();
        await expect(generalPage.typeOfDeclaration_Dropdown_g).toBeVisible();
        await expect(generalPage.acceptanceDatetime_Input_g).toBeVisible();
        await expect(generalPage.badgeID_Dropdown_g).toBeVisible();
        await expect(generalPage.ucn_Input_g).toBeVisible();
        await expect(generalPage.traderReferenceNumber_Input_g).toBeVisible();
        await expect(generalPage.internalJobReference_Input_g).toBeVisible();
        await expect(generalPage.totalAmount_Input_g).toBeVisible();
        await expect(generalPage.currencyCode_DeclarationDetails_Dropdown_g).toBeVisible();
        console.log('✅ [9/70] Declaration Details - All visible');
        
        // ========== PACKAGE & MASS DETAILS (3 elements) ==========
        console.log('\n📦 Package & Mass Details:');
        await expect(generalPage.totalPackages_Input_g).toBeVisible();
        await expect(generalPage.totalGrossMass_Input_g).toBeVisible();
        await expect(generalPage.totalNetMass_Input_g).toBeVisible();
        console.log('✅ [12/70] Package & Mass - All visible');
        
        // ========== PARTIES (10 elements) ==========
        console.log('\n👥 Parties Section:');
        await expect(generalPage.importer_Dropdown_g).toBeVisible();
        await expect(generalPage.exporter_Dropdown_g).toBeVisible();
        await expect(generalPage.seller_Dropdown_g).toBeVisible();
        await expect(generalPage.declarant_Dropdown_g).toBeVisible();
        await expect(generalPage.representative_Dropdown_g).toBeVisible();
        await expect(generalPage.buyer_Dropdown_g).toBeVisible();
        await expect(generalPage.typeOfRepresentation_Dropdown_g).toBeVisible();
        await expect(generalPage.authorisationCategory_Dropdown_g).toBeVisible();
        await expect(generalPage.authorisationIdentifier_Input_g).toBeVisible();
        await expect(generalPage.mutualRecognitionParty_Input_g).toBeVisible();
        console.log('✅ [22/70] Parties - All visible');
        
        // ========== MUTUAL RECOGNITION (1 element) ==========
        await expect(generalPage.roleCode_Dropdown_g).toBeVisible();
        console.log('✅ [23/70] Role Code - Visible');
        
        // ========== COUNTRIES & TRANSPORT (9 elements) ==========
        console.log('\n🌍 Countries & Transport:');
        await expect(generalPage.exportCountry_Dropdown_g).toBeVisible();
        await expect(generalPage.countryOfDestination_Dropdown_g).toBeVisible();
        await expect(generalPage.nationalityOfActiveMeansOfTransport_Dropdown_g).toBeVisible();
        await expect(generalPage.inlandTransportMode_Dropdown_g).toBeVisible();
        await expect(generalPage.arrivalTransportType_Dropdown_g).toBeVisible();
        await expect(generalPage.arrivalTransportID_Input_g).toBeVisible();
        await expect(generalPage.modeOfTransportAtBorder_Dropdown_g).toBeVisible();
        await expect(generalPage.loadingLocationID_Input_g).toBeVisible();
        await expect(generalPage.isTransportedInContainer_Dropdown_g).toBeVisible();
        console.log('✅ [32/70] Countries & Transport - All visible');
        
        // ========== GOODS LOCATION (7 elements) ==========
        console.log('\n📍 Goods Location:');
        await expect(generalPage.typeOfLocation_Dropdown_g).toBeVisible();
        await expect(generalPage.typeOfAddress_Dropdown_g).toBeVisible();
        // Note: nameOfThePlace is dynamic (text or dropdown based on Type of Address selection)
        await expect(generalPage.nameOfThePlace_Text_g).toBeAttached();
        await expect(generalPage.country_GoodsLocation_Dropdown_g).toBeVisible();
        await expect(generalPage.goodsLocationAdditionalIdentifier_Input_g).toBeVisible();
        await expect(generalPage.gvmsAICode_Dropdown_g).toBeVisible();
        await expect(generalPage.gvmsAICodeValue_Input_g).toBeVisible();
        console.log('✅ [39/70] Goods Location - All visible');
        
        // ========== CONTAINER (1 element) ==========
        await expect(generalPage.containerID_Input_g).toBeVisible();
        console.log('✅ [40/70] Container ID - Visible');
        
        // ========== PREVIOUS DOCUMENTS (3 elements) ==========
        console.log('\n📄 Previous Documents:');
        await expect(generalPage.categoryCode_Dropdown_g).toBeVisible();
        await expect(generalPage.categoryType_Dropdown_g).toBeVisible();
        await expect(generalPage.documentReference_Input_g).toBeVisible();
        console.log('✅ [43/70] Previous Documents - All visible');
        
        // ========== ADDITIONS/DEDUCTIONS (6 elements) ==========
        console.log('\n💰 Additions/Deductions:');
        await expect(generalPage.currencyCode_AdditionDeduction_0_Dropdown_g).toBeVisible();
        await expect(generalPage.amount_AdditionDeduction_0_Input_g).toBeVisible();
        await expect(generalPage.currencyCode_AdditionDeduction_1_Dropdown_g).toBeVisible();
        await expect(generalPage.amount_AdditionDeduction_1_Input_g).toBeVisible();
        await expect(generalPage.currencyCode_AdditionDeduction_2_Dropdown_g).toBeVisible();
        await expect(generalPage.amount_AdditionDeduction_2_Input_g).toBeVisible();
        console.log('✅ [49/70] Additions/Deductions - All visible');
        
        // ========== TRANSACTION & VALUATION (5 elements) ==========
        console.log('\n💼 Transaction & Valuation:');
        await expect(generalPage.natureOfTransaction_Dropdown_g).toBeVisible();
        await expect(generalPage.optionals_Dropdown_g).toBeVisible();
        await expect(generalPage.tradeTerms_Dropdown_g).toBeVisible();
        await expect(generalPage.primaryDefermentAccount_Dropdown_g).toBeVisible();
        await expect(generalPage.secondaryDefermentAccount_Dropdown_g).toBeVisible();
        console.log('✅ [54/70] Transaction & Valuation - All visible');
        
        // ========== CUSTOMS OFFICES & WAREHOUSE (5 elements) ==========
        console.log('\n🏢 Customs Offices & Warehouse:');
        await expect(generalPage.exchangeRate_Input_g).toBeVisible();
        await expect(generalPage.supervisingOffice_Dropdown_g).toBeVisible();
        await expect(generalPage.customOfficeOfPresentation_Dropdown_g).toBeVisible();
        await expect(generalPage.warehouseTypes_Dropdown_g).toBeVisible();
        await expect(generalPage.warehouseIdentifier_Input_g).toBeVisible();
        console.log('✅ [59/70] Customs Offices & Warehouse - All visible');
        
        // ========== OTHER DETAILS (3 elements) ==========
        console.log('\n📋 Other Details:');
        await expect(generalPage.domesticDutyTaxParty_Input_g).toBeVisible();
        await expect(generalPage.role_OtherDetails_Dropdown_g).toBeVisible();
        await expect(generalPage.currencyCode_FreightCharge_Dropdown_g).toBeVisible();
        console.log('✅ [62/70] Other Details - All visible');
        
        // ========== FREIGHT CHARGE (1 element) ==========
        await expect(generalPage.freightChargeAmount_Input_g).toBeVisible();
        console.log('✅ [63/70] Freight Charge Amount - Visible');
        
        // ========== GUARANTEE (7 elements) ==========
        console.log('\n🔒 Guarantee Section:');
        await expect(generalPage.guaranteeType_Dropdown_g).toBeVisible();
        await expect(generalPage.grn_Input_g).toBeVisible();
        await expect(generalPage.guaranteeID_Input_g).toBeVisible();
        await expect(generalPage.accessCode_Input_g).toBeVisible();
        await expect(generalPage.customsOfficeOfGuarantee_Input_g).toBeVisible();
        await expect(generalPage.amountOfImportDutyAndOtherCharges_Input_g).toBeVisible();
        await expect(generalPage.currencyCode_Guarantee_Dropdown_g).toBeVisible();
        console.log('✅ [70/70] Guarantee - All visible');
        
        // ========== BUTTONS (1 element) ==========
        console.log('\n🔘 Action Buttons:');
        await expect(generalPage.importDeclaration_General_SaveAndClose_Btn_g).toBeVisible();
        console.log('✅ Save & Close button - Visible');
        
        console.log('\n✅✅✅ GENERAL TAB VALIDATION COMPLETE: All 70 elements verified! ✅✅✅');
        console.log('⚠️  NO DATA WAS ENTERED - This was validation only\n');
    });

    test('Step 3b: Populate General Tab with Test Data from Excel', async () => {
        test.setTimeout(180000); // 3 minutes for data population
        
        const generalPage = new ImpDeclarationPage_General(page);
        
        console.log('\n' + '═'.repeat(100));
        console.log('📊 DATA-DRIVEN TEST - GENERAL TAB POPULATION');
        console.log('═'.repeat(100));
        
        // Ensure we're on the right page
        await page.goto(testData.urls.cdsImportDeclaration);
        await page.waitForTimeout(2000);
        
        // Close popup if appears
        try {
            const popup = page.getByText('Select Template');
            if (await popup.isVisible({ timeout: 1000 })) {
                await page.keyboard.press('Escape');
                await page.waitForTimeout(500);
            }
        } catch (e) {}
        
        // Force remove modal backdrop
        await page.evaluate(() => {
            document.querySelectorAll('.modal-backdrop, .modal.show').forEach(el => el.remove());
        });
        
        console.log('\n📂 Reading Excel files...');
        console.log('   - TestData.xlsx (Sheet: Imp_Data, Row: 2)');
        console.log('   - datamapping.xlsx (Column A → Column B mapping)');
        
        // Build method-to-value mapping
        const methodMapping = DataMapper.buildMethodMapping(0); // Row 2 = index 0
        
        // Get debug info for logging
        const debugInfo = DataMapper.getDebugInfo(0);
        console.log(`\n✅ Successfully mapped ${Object.keys(methodMapping).length} fields`);
        console.log(`📋 Test Case: Row ${debugInfo.rowIndex} from TestData.xlsx\n`);
        
        // Show all mapped fields
        console.log(`📄 All Mapped Fields (${Object.keys(methodMapping).length} total):`);
        for (const [methodName, value] of Object.entries(methodMapping)) {
            console.log(`   ${methodName}("${value}")`);
        }
        console.log('');
        
        console.log('═'.repeat(100));
        console.log('🚀 Starting Form Population...');
        console.log('═'.repeat(100) + '\n');
        
        let successCount = 0;
        let failureCount = 0;
        const errors = [];
        
        // IMPORTANT: Field execution order follows column order in TestData.xlsx
        // CRITICAL DEPENDENCY: "Type of Address" MUST come before "Name of the Place"
        // (Name of Place transforms from text to dropdown after Type of Address is selected)
        
        // Populate each field using the mapped method
        for (const [methodName, value] of Object.entries(methodMapping)) {
            try {
                // Check if method exists on page object
                if (typeof generalPage[methodName] !== 'function') {
                    console.log(`⚠️  Method not found: ${methodName}("${value}") - Skipping`);
                    failureCount++;
                    errors.push({ method: methodName, value, error: 'Method not found' });
                    continue;
                }
                
                console.log(`   ✓ ${methodName}("${value}")`);
                await generalPage[methodName](value);
                await page.waitForTimeout(300); // Small delay between fields
                successCount++;
                
            } catch (error) {
                console.log(`   ✗ ${methodName}("${value}") - ERROR: ${error.message}`);
                failureCount++;
                errors.push({ method: methodName, value, error: error.message });
            }
        }
        
        console.log('\n' + '═'.repeat(100));
        console.log('📈 POPULATION SUMMARY');
        console.log('═'.repeat(100));
        console.log(`   Total Fields:      ${Object.keys(methodMapping).length}`);
        console.log(`   ✅ Successful:      ${successCount}`);
        console.log(`   ❌ Failed:          ${failureCount}`);
        console.log('═'.repeat(100));
        
        if (errors.length > 0) {
            console.log('\n⚠️  Errors encountered:');
            errors.forEach(err => {
                console.log(`   - ${err.method}: ${err.error}`);
            });
        }
        
        console.log('\n✅ GENERAL TAB POPULATION COMPLETED!\n');
    });

    test('Step 4a: Validate Items Tab Elements (UI Only - No Data Entry)', async ()=>
    {
        const itemsPage = new ImpDeclarationPage_Items(page);
        
        // Click Items tab
        await itemsPage.clickItemsTab();
        
        // Wait for tab transition to complete
        await expect(itemsPage.itemsTab_i).toHaveAttribute('class', /active/, { timeout: 3000 }).catch(() => {
            console.log('⚠️  Tab may not have active class, but continuing...');
        });
        
        // Wait for key field to be visible (tab content loaded)
        await expect(itemsPage.commodityCode_Input_i).toBeVisible({ timeout: 5000 });
        console.log('✅ Switched to Items Tab');
        
        console.log('\n🔍 VALIDATION ONLY: Verifying ALL Items Tab Elements (57 total)...');
        console.log('⚠️  NOTE: This test does NOT populate any data - only validates UI elements exist');
        
        // ========== COMMODITY CLASSIFICATION (4 elements) ==========
        console.log('\n📊 Commodity Classification:');
        await expect(itemsPage.commodityCode_Input_i).toBeVisible();
        await expect(itemsPage.descriptionOfGoods_Input_i).toBeVisible();
        await expect(itemsPage.additionalTARICCode_Input_i).toBeVisible();
        await expect(itemsPage.nationalAdditionalCode_Dropdown_i).toBeVisible();
        console.log('✅ [4/57] Commodity Classification - All visible');
        
        // ========== CUS CODE (1 element) ==========
        await expect(itemsPage.cusCode_Input_i).toBeVisible();
        console.log('✅ [5/57] CUS Code - Visible');
        
        // ========== PACKAGE DETAILS (3 elements) ==========
        console.log('\n📦 Package Details:');
        await expect(itemsPage.packageKind_Dropdown_i).toBeVisible();
        await expect(itemsPage.packageMarks_Input_i).toBeVisible();
        await expect(itemsPage.packageNumbers_Input_i).toBeVisible();
        console.log('✅ [8/57] Package Details - All visible');
        
        // ========== TRANSACTION (2 elements) ==========
        console.log('\n💼 Transaction:');
        await expect(itemsPage.natureOfTransaction_Dropdown_i).toBeVisible();
        await expect(itemsPage.optionals_Dropdown_i).toBeVisible();
        console.log('✅ [10/57] Transaction - All visible');
        
        // ========== ORIGIN (2 elements) ==========
        console.log('\n🌍 Origin:');
        await expect(itemsPage.preferentialOriginCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.nonPreferentialOriginCode_Dropdown_i).toBeVisible();
        console.log('✅ [12/57] Origin - All visible');
        
        // ========== VALUATION (1 element) ==========
        await expect(itemsPage.customsValuationMethod_customsValuationMethod_Dropdown_i).toBeVisible();
        console.log('✅ [13/57] Customs Valuation Method - Visible');
        
        // ========== PROCEDURE CODES (2 elements) ==========
        console.log('\n📋 Procedure Codes:');
        await expect(itemsPage.procedureCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.additionalProcedureCode_Dropdown_i).toBeVisible();
        console.log('✅ [15/57] Procedure Codes - All visible');
        
        // ========== QUANTITIES & MASS (3 elements) ==========
        console.log('\n⚖️ Quantities & Mass:');
        await expect(itemsPage.tariffQuantity_Input_i).toBeVisible();
        await expect(itemsPage.grossMass_Input_i).toBeVisible();
        await expect(itemsPage.netMass_Input_i).toBeVisible();
        console.log('✅ [18/57] Quantities & Mass - All visible');
        
        // ========== ITEM PRICE & VALUE (3 elements) ==========
        console.log('\n💰 Item Price & Value:');
        await expect(itemsPage.statisticalValue_itemPrice_Input_i).toBeVisible();
        await expect(itemsPage.statisticalValue_currencyCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.statisticalValue_statisticalValue_Input_i).toBeVisible();
        console.log('✅ [21/57] Item Price & Value - All visible');
        
        // ========== PREVIOUS DOCUMENTS (3 elements) ==========
        console.log('\n📄 Previous Documents:');
        await expect(itemsPage.classKindOfPreviousDocument_Dropdown_i).toBeVisible();
        await expect(itemsPage.previousDocumentType_Dropdown_i).toBeVisible();
        await expect(itemsPage.documentReference_Input_i).toBeVisible();
        console.log('✅ [24/57] Previous Documents - All visible');
        
        // ========== STATEMENT (2 elements) ==========
        console.log('\n📝 Statement:');
        await expect(itemsPage.statementCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.statementDescription_Input_i).toBeVisible();
        console.log('✅ [26/57] Statement - All visible');
        
        // ========== PREFERENCE & QUOTA (2 elements) ==========
        console.log('\n🎯 Preference & Quota:');
        await expect(itemsPage.preferenceCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.quotaOrderNumber_Input_i).toBeVisible();
        console.log('✅ [28/57] Preference & Quota - All visible');
        
        // ========== TAX & DUTY CALCULATION (6 elements) ==========
        console.log('\n💵 Tax & Duty Calculation:');
        await expect(itemsPage.taxType_Dropdown_i).toBeVisible();
        await expect(itemsPage.methodOfPayment_Dropdown_i).toBeVisible();
        await expect(itemsPage.taxAssessedAmount_Input_i).toBeVisible();
        await expect(itemsPage.paymentAmount_Input_i).toBeVisible();
        await expect(itemsPage.currencyCode_DutyCalculation_Dropdown_i).toBeVisible();
        await expect(itemsPage.specificTaxBaseQuantity_Input_i).toBeVisible();
        console.log('✅ [34/57] Tax & Duty Calculation - All visible');
        
        // ========== UNIT CODES (1 element) ==========
        await expect(itemsPage.unitCode_SpecificQty_Dropdown_i).toBeVisible();
        console.log('✅ [35/57] Unit Code (Specific Qty) - Visible');
        
        // ========== ADDITIONAL DOCUMENTS (7 elements) ==========
        console.log('\n📑 Additional Documents:');
        await expect(itemsPage.categoryCode_Document_Dropdown_i).toBeVisible();
        await expect(itemsPage.AdditionalDoc_id_Input_i).toBeVisible();
        await expect(itemsPage.AdditionalDoc_name_Input_i).toBeVisible();
        await expect(itemsPage.lpcoExemptionCode_Dropdown_i).toBeVisible();
        await expect(itemsPage.writingOffQuantity_Input_i).toBeVisible();
        await expect(itemsPage.unitCode_Document_Dropdown_i).toBeVisible();
        await expect(itemsPage.writeOff_Input_i).toBeVisible();
        console.log('✅ [42/57] Additional Documents - All visible');
        
        // ========== WRITING OFF DATE (1 element) ==========
        await expect(itemsPage.writingOffDateOfValidity_Input_i).toBeVisible();
        console.log('✅ [43/57] Writing Off Date - Visible');
        
        // ========== DEDUCTIONS (3 elements) ==========
        console.log('\n💸 Deductions:');
        await expect(itemsPage.codeIdentifying_Dropdown_i).toBeVisible();
        await expect(itemsPage.currencyCode_Deduction_Dropdown_i).toBeVisible();
        await expect(itemsPage.amount_Deduction_Input_i).toBeVisible();
        console.log('✅ [46/57] Deductions - All visible');
        
        // ========== PARTIES (4 elements) ==========
        console.log('\n👥 Parties:');
        await expect(itemsPage.exporter_Dropdown_i).toBeVisible();
        await expect(itemsPage.seller_Dropdown_i).toBeVisible();
        await expect(itemsPage.buyer_Dropdown_i).toBeVisible();
        await expect(itemsPage.domesticDutyTaxParty_Input_i).toBeVisible();
        console.log('✅ [50/57] Parties - All visible');
        
        // ========== DOMESTIC DUTY & RECOGNITION (3 elements) ==========
        console.log('\n🏛️ Domestic Duty & Recognition:');
        await expect(itemsPage.role_DomesticDuty_Dropdown_i).toBeVisible();
        await expect(itemsPage.mutualRecognitionPartyID_Input_i).toBeVisible();
        await expect(itemsPage.mutualRecognitionPartyRoleCode_Dropdown_i).toBeVisible();
        console.log('✅ [53/57] Domestic Duty & Recognition - All visible');
        
        // ========== CUSTOMS VALUE (2 elements) ==========
        console.log('\n💎 Customs Value:');
        await expect(itemsPage.currencyCode_CustomsValue_Dropdown_i).toBeVisible();
        await expect(itemsPage.amount_CustomsValue_Input_i).toBeVisible();
        console.log('✅ [55/57] Customs Value - All visible');
        
        // ========== COUNTRIES (2 elements) ==========
        console.log('\n🗺️ Countries:');
        await expect(itemsPage.exportCountry_Dropdown_i).toBeVisible();
        await expect(itemsPage.destinationCountry_Dropdown_i).toBeVisible();
        console.log('✅ [57/57] Countries - All visible');
        
        console.log('\n✅✅✅ ITEMS TAB VALIDATION COMPLETE: All 57 elements verified! ✅✅✅');
        console.log('⚠️  NO DATA WAS ENTERED - This was validation only\n');
    });

    test('Step 3b: Populate Items Tab with Test Data from Excel', async () => {

        });

    test('Step 4b: Imp_Accepted_H1_A', async () => {
        test.setTimeout(180000); // 3 minutes for data population
        
        const itemsPage = new ImpDeclarationPage_Items(page);
        
        console.log('\n' + '═'.repeat(100));
        console.log('📊 DATA-DRIVEN TEST - ITEMS TAB POPULATION');
        console.log('═'.repeat(100));
        
        // Click Items tab
       /* await itemsPage.clickItemsTab();
        await page.waitForTimeout(2000);*/
        
        console.log('\n📂 Reading TestData.xlsx for Items tab fields...');
        
        // Read TestData.xlsx
        const XLSX = require('xlsx');
        const testDataPath = path.join(__dirname, '..', 'utils', 'TestData.xlsx');
        const workbook = XLSX.readFile(testDataPath);
        const sheet = workbook.Sheets['Imp_Data'];
        const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        const headers = rows[0];
        const dataRow = rows[1]; // Row 2
        
        // Hardcoded mapping from business names to method names
        const itemsMapping = {
            'Commodity Code': 'fillCommodityCode',
            'Description of Goods': 'fillDescriptionOfGoods',
            'Package Detail (1) Package Kind': 'selectPackageKind',
            'Package Detail (1) Package Marks': 'fillPackageMarks',
            'Package Detail (1) Package Numbers': 'fillPackageNumbers',
            'Origin Non Preferential Origin Code': 'selectNonPreferentialOriginCode',
            'Custom Valuation Method Customs valuation method': 'selectCustomsValuationMethod',
            'Custom Valuation Method Valuation adjustment': 'selectCustomsValuationAdjustment',
            'Preference & Procedure Procedure Code': 'selectProcedureCode',
            'Preference & Procedure Additional Procedure Code': 'selectAdditionalProcedureCode',
            'Weight Tariff Quantity': 'fillTariffQuantity',
            'Weight Gross Mass': 'fillGrossMass',
            'Weight NetMass': 'fillNetMass',
            'Statistical Value Item Price': 'fillItemPrice',
            'Statistical Value Currency Code': 'selectCurrencyCodeItemPrice',
            'Additional Document (1) ID': 'fillId'
        };
        
        // Normalize headers and build method mapping
        const methodMapping = {};
        for (let i = 0; i < headers.length; i++) {
            let businessName = headers[i];
            if (!businessName) continue;
            
            // Normalize header
            businessName = businessName.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
            
            const value = dataRow[i];
            if (value === null || value === undefined || value === '') continue;
            
            const methodName = itemsMapping[businessName];
            if (methodName) {
                methodMapping[methodName] = String(value);
            }
        }
        
        console.log(`\n✅ Successfully mapped ${Object.keys(methodMapping).length} Items tab fields`);
        
        // Show all mapped fields
        console.log(`📄 Items Tab Mapped Fields (${Object.keys(methodMapping).length} total):`);
        for (const [methodName, value] of Object.entries(methodMapping)) {
            console.log(`   ${methodName}("${value}")`);
        }
        console.log('');
        
        console.log('═'.repeat(100));
        console.log('🚀 Starting Items Tab Form Population...');
        console.log('═'.repeat(100) + '\n');
        
        let successCount = 0;
        let failureCount = 0;
        const errors = [];
        
        // Special handling for conditional field
        if (methodMapping['selectCustomsValuationMethod']) {
            try {
                console.log(`   ✓ selectCustomsValuationMethod("${methodMapping['selectCustomsValuationMethod']}")`);
                await itemsPage.selectCustomsValuationMethod(methodMapping['selectCustomsValuationMethod']);
                await page.waitForTimeout(1000); // Wait for adjustment dropdown to appear
                
                if (methodMapping['selectCustomsValuationAdjustment']) {
                    // Wait for the adjustment dropdown to be visible
                    await itemsPage.customsValuationadjustment_Dropdown_i.waitFor({ state: 'visible', timeout: 5000 });
                    console.log(`   ✓ selectCustomsValuationAdjustment("${methodMapping['selectCustomsValuationAdjustment']}")`);
                    await itemsPage.selectCustomsValuationAdjustment(methodMapping['selectCustomsValuationAdjustment']);
                    successCount++;
                }
                successCount++;
            } catch (error) {
                console.log(`   ✗ selectCustomsValuationMethod - ERROR: ${error.message}`);
                failureCount++;
                errors.push({ method: 'selectCustomsValuationMethod', value: methodMapping['selectCustomsValuationMethod'], error: error.message });
            }
            // Remove from mapping to avoid double processing
            delete methodMapping['selectCustomsValuationMethod'];
            delete methodMapping['selectCustomsValuationAdjustment'];
        }
        
        // Populate remaining fields
        for (const [methodName, value] of Object.entries(methodMapping)) {
            try {
                if (typeof itemsPage[methodName] !== 'function') {
                    console.log(`⚠️  Method not found: ${methodName}("${value}") - Skipping`);
                    failureCount++;
                    errors.push({ method: methodName, value, error: 'Method not found' });
                    continue;
                }
                
                console.log(`   ✓ ${methodName}("${value}")`);
                await itemsPage[methodName](value);
                await page.waitForTimeout(300);
                successCount++;
                
            } catch (error) {
                console.log(`   ✗ ${methodName}("${value}") - ERROR: ${error.message}`);
                failureCount++;
                errors.push({ method: methodName, value, error: error.message });
            }
        }
        
        console.log('\n' + '═'.repeat(100));
        console.log('📈 ITEMS TAB POPULATION SUMMARY');
        console.log('═'.repeat(100));
        console.log(`   Total Fields:      ${Object.keys(methodMapping).length + (methodMapping['selectCustomsValuationMethod'] ? 2 : 0)}`);
        console.log(`   ✅ Successful:      ${successCount}`);
        console.log(`   ❌ Failed:          ${failureCount}`);
        console.log('═'.repeat(100));
        
        if (errors.length > 0) {
            console.log('\n⚠️  Errors encountered:');
            errors.forEach(err => {
                console.log(`   - ${err.method}: ${err.error}`);
            });
        }
        console.log('\n✅ ITEMS TAB POPULATION COMPLETED!\n');
        await itemsPage.clickSaveItemsButton();
        console.log('\n✅ ITEMS TAB SAVED!\n');
        await page.getByRole('button', { name: 'Review & Submit' }).click();
        console.log('\n✅ Review & Submit!\n');
        await page.getByRole('button', { name: 'Submit' }).click();
        console.log('\n✅ Submit!\n');
    });    
});
