const { chromium } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

(async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
        storageState: path.join(__dirname, '..', 'tests', 'auth.json')
    });
    const page = await context.newPage();

    try {
        console.log('🔍 Navigating to Import Declaration page...');
        await page.goto('https://app.customscloud.co/cds/import', { timeout: 60000, waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(3000);

        // Close popup if appears
        try {
            const popup = page.getByText('Select Template');
            if (await popup.isVisible({ timeout: 2000 })) {
                await page.keyboard.press('Escape');
                await page.waitForTimeout(500);
            }
        } catch (e) {}

        // Force remove modal
        await page.evaluate(() => {
            document.querySelectorAll('.modal-backdrop, .modal.show').forEach(el => el.remove());
        });

        console.log('\n📋 EXTRACTING GENERAL TAB ELEMENTS...\n');

        // ===== MULTISELECT DROPDOWNS WITH ARIA-CONTROLS =====
        const multiselectDropdowns = await page.evaluate(() => {
            const elements = [];
            const multiselects = document.querySelectorAll('input.multiselect-search[role="combobox"]');
            
            multiselects.forEach((el, index) => {
                const ariaControls = el.getAttribute('aria-controls');
                const ariaLabel = el.getAttribute('aria-label');
                const placeholder = el.getAttribute('placeholder');
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                
                elements.push({
                    index,
                    label,
                    ariaControls,
                    ariaLabel,
                    placeholder,
                    isVisible,
                    selector: ariaControls ? `[aria-controls="${ariaControls}"]` : null,
                    classList: el.className
                });
            });
            
            return elements;
        });

        console.log('🔹 MULTISELECT DROPDOWNS (with aria-controls):');
        console.log('='.repeat(80));
        multiselectDropdowns.filter(el => el.isVisible).forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    aria-controls: ${el.ariaControls}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log(`    Alt nth(): page.locator('input.multiselect-search:visible').nth(${idx})`);
            console.log('');
        });

        // ===== SELECT DROPDOWNS (Standard HTML Select) =====
        const selectDropdowns = await page.evaluate(() => {
            const elements = [];
            const selects = document.querySelectorAll('select');
            
            selects.forEach(el => {
                const id = el.id;
                const name = el.name;
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                
                if (isVisible) {
                    elements.push({
                        label,
                        id,
                        name,
                        selector: id ? `#${id}` : `[name="${name}"]`
                    });
                }
            });
            
            return elements;
        });

        console.log('\n🔹 SELECT DROPDOWNS (Standard <select> elements):');
        console.log('='.repeat(80));
        selectDropdowns.forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    ID: ${el.id || 'N/A'}, Name: ${el.name || 'N/A'}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log('');
        });

        // ===== INPUT FIELDS =====
        const inputFields = await page.evaluate(() => {
            const elements = [];
            const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="date"], input[type="datetime-local"], textarea');
            
            inputs.forEach(el => {
                const id = el.id;
                const name = el.name;
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                const isMultiselectSearch = el.classList.contains('multiselect-search');
                
                if (isVisible && !isMultiselectSearch) {
                    elements.push({
                        label,
                        id,
                        name,
                        type: el.type,
                        tagName: el.tagName.toLowerCase(),
                        selector: id ? `#${id}` : `[name="${name}"]`
                    });
                }
            });
            
            return elements;
        });

        console.log('\n🔹 INPUT FIELDS (Text, Number, Date):');
        console.log('='.repeat(80));
        inputFields.forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    ID: ${el.id || 'N/A'}, Name: ${el.name || 'N/A'}, Type: ${el.type}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log('');
        });

        // ===== NOW CHECK ITEMS TAB =====
        console.log('\n\n📋 EXTRACTING ITEMS TAB ELEMENTS...\n');
        
        await page.getByText('2 Items').click();
        await page.waitForTimeout(1000);

        const itemsMultiselect = await page.evaluate(() => {
            const elements = [];
            const multiselects = document.querySelectorAll('input.multiselect-search[role="combobox"]');
            
            multiselects.forEach((el, index) => {
                const ariaControls = el.getAttribute('aria-controls');
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                
                if (isVisible) {
                    elements.push({
                        index,
                        label,
                        ariaControls,
                        selector: ariaControls ? `[aria-controls="${ariaControls}"]` : null
                    });
                }
            });
            
            return elements;
        });

        console.log('🔹 ITEMS TAB - MULTISELECT DROPDOWNS:');
        console.log('='.repeat(80));
        itemsMultiselect.forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    aria-controls: ${el.ariaControls}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log(`    Alt nth(): page.locator('input.multiselect-search:visible').nth(${idx})`);
            console.log('');
        });

        const itemsSelects = await page.evaluate(() => {
            const elements = [];
            const selects = document.querySelectorAll('select');
            
            selects.forEach(el => {
                const id = el.id;
                const name = el.name;
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                
                if (isVisible) {
                    elements.push({
                        label,
                        id,
                        name,
                        selector: id ? `#${id}` : `[name="${name}"]`
                    });
                }
            });
            
            return elements;
        });

        console.log('\n🔹 ITEMS TAB - SELECT DROPDOWNS:');
        console.log('='.repeat(80));
        itemsSelects.forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    ID: ${el.id || 'N/A'}, Name: ${el.name || 'N/A'}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log('');
        });

        const itemsInputs = await page.evaluate(() => {
            const elements = [];
            const inputs = document.querySelectorAll('input[type="text"], input[type="number"], input[type="date"], textarea');
            
            inputs.forEach(el => {
                const id = el.id;
                const name = el.name;
                const formGroup = el.closest('.form-group');
                let label = '';
                
                if (formGroup) {
                    const labelEl = formGroup.querySelector('label');
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                const isVisible = el.offsetParent !== null;
                const isMultiselectSearch = el.classList.contains('multiselect-search');
                
                if (isVisible && !isMultiselectSearch) {
                    elements.push({
                        label,
                        id,
                        name,
                        type: el.type,
                        selector: id ? `#${id}` : `[name="${name}"]`
                    });
                }
            });
            
            return elements;
        });

        console.log('\n🔹 ITEMS TAB - INPUT FIELDS:');
        console.log('='.repeat(80));
        itemsInputs.forEach((el, idx) => {
            console.log(`[${idx + 1}] Label: "${el.label}"`);
            console.log(`    ID: ${el.id || 'N/A'}, Name: ${el.name || 'N/A'}, Type: ${el.type}`);
            console.log(`    Locator: page.locator('${el.selector}')`);
            console.log('');
        });

        // Save to file
        const report = {
            generalTab: {
                multiselectDropdowns: multiselectDropdowns.filter(el => el.isVisible),
                selectDropdowns,
                inputFields
            },
            itemsTab: {
                multiselectDropdowns: itemsMultiselect,
                selectDropdowns: itemsSelects,
                inputFields: itemsInputs
            }
        };

        fs.writeFileSync(
            path.join(__dirname, 'ELEMENT_LOCATORS_REPORT.json'),
            JSON.stringify(report, null, 2)
        );

        console.log('\n✅ Report saved to: scripts/ELEMENT_LOCATORS_REPORT.json');
        console.log('\n📊 SUMMARY:');
        console.log(`   General Tab Multiselect: ${report.generalTab.multiselectDropdowns.length}`);
        console.log(`   General Tab Select: ${report.generalTab.selectDropdowns.length}`);
        console.log(`   General Tab Inputs: ${report.generalTab.inputFields.length}`);
        console.log(`   Items Tab Multiselect: ${report.itemsTab.multiselectDropdowns.length}`);
        console.log(`   Items Tab Select: ${report.itemsTab.selectDropdowns.length}`);
        console.log(`   Items Tab Inputs: ${report.itemsTab.inputFields.length}`);

    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        await page.waitForTimeout(2000);
        await browser.close();
    }
})();
