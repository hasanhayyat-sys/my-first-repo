const { chromium } = require('@playwright/test');
const testData = require('../config/testData');
const LoginPage = require('../pages/LoginPage');
const fs = require('fs');

async function generateUniqueSelectors() {
    const browser = await chromium.launch({ headless: false, slowMo: 300 });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    const results = {
        generalTab: [],
        itemsTab: []
    };
    
    try {
        // Login
        console.log('🔐 Logging in...');
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLoginPage();
        await page.waitForTimeout(2000);
        await loginPage.login(testData.login.validUser.email, testData.login.validUser.password);
        await page.waitForTimeout(3000);
        console.log('✅ Login successful\n');
        
        // Navigate
        console.log('📋 Navigating to CDS Import Declaration...');
        await page.goto('https://app.customscloud.co/cds/import');
        await page.waitForTimeout(3000);
        
        // Close popup
        try {
            await page.keyboard.press('Escape');
            await page.waitForTimeout(500);
        } catch (e) {}
        
        // Scroll to load all elements
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
        await page.waitForTimeout(2000);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
        
        console.log('=' .repeat(90));
        console.log('GENERAL TAB - GENERATING UNIQUE SELECTORS');
        console.log('=' .repeat(90) + '\n');
        
        // Extract all interactive elements and generate multiple selector strategies
        const generalElements = await page.evaluate(() => {
            const elements = [];
            const allInputsSelects = document.querySelectorAll('input, select, textarea');
            
            allInputsSelects.forEach((el) => {
                const rect = el.getBoundingClientRect();
                const isVisible = rect.width > 0 && rect.height > 0;
                
                if (!isVisible) return;
                
                // Get all possible attributes
                const attrs = {
                    id: el.id || null,
                    name: el.name || null,
                    type: el.type || null,
                    role: el.getAttribute('role') || null,
                    ariaControls: el.getAttribute('aria-controls') || null,
                    ariaLabel: el.getAttribute('aria-label') || null,
                    ariaDescribedby: el.getAttribute('aria-describedby') || null,
                    placeholder: el.placeholder || null,
                    class: el.className || null,
                    dataTestId: el.getAttribute('data-testid') || null,
                    dataId: el.getAttribute('data-id') || null,
                    tagName: el.tagName.toLowerCase()
                };
                
                // Get label
                let label = '';
                if (attrs.id) {
                    const labelEl = document.querySelector(`label[for="${attrs.id}"]`);
                    if (labelEl) label = labelEl.textContent.trim();
                }
                if (!label) {
                    const parent = el.closest('.form-group, .field, .input-group, [class*="form"]');
                    if (parent) {
                        const labelInParent = parent.querySelector('label');
                        if (labelInParent) label = labelInParent.textContent.trim();
                    }
                }
                
                elements.push({
                    ...attrs,
                    label: label || 'N/A'
                });
            });
            
            return elements;
        });
        
        // Generate unique selectors for each element
        for (let i = 0; i < generalElements.length; i++) {
            const el = generalElements[i];
            
            // Generate multiple selector strategies
            const strategies = [];
            
            // Strategy 1: ID only (if exists)
            if (el.id) {
                strategies.push({
                    type: 'id-only',
                    selector: `#${el.id}`,
                    priority: 1
                });
            }
            
            // Strategy 2: ID + Tag (more specific)
            if (el.id) {
                strategies.push({
                    type: 'id-with-tag',
                    selector: `${el.tagName}#${el.id}`,
                    priority: 2
                });
            }
            
            // Strategy 3: Attribute combination (like user's example)
            if (el.role && el.ariaControls) {
                const classSelector = el.class ? `.${el.class.split(' ')[0]}` : '';
                strategies.push({
                    type: 'aria-combo',
                    selector: `${el.tagName}${classSelector}[role="${el.role}"][aria-controls="${el.ariaControls}"]`,
                    priority: 3
                });
            }
            
            // Strategy 4: Class + Role
            if (el.class && el.role) {
                const mainClass = el.class.split(' ').filter(c => c.length > 3)[0];
                if (mainClass) {
                    strategies.push({
                        type: 'class-role',
                        selector: `${el.tagName}.${mainClass}[role="${el.role}"]`,
                        priority: 4
                    });
                }
            }
            
            // Strategy 5: Name attribute
            if (el.name) {
                strategies.push({
                    type: 'name-attr',
                    selector: `${el.tagName}[name="${el.name}"]`,
                    priority: 5
                });
            }
            
            // Strategy 6: Type + Name
            if (el.type && el.name) {
                strategies.push({
                    type: 'type-name',
                    selector: `${el.tagName}[type="${el.type}"][name="${el.name}"]`,
                    priority: 6
                });
            }
            
            // Test each strategy for uniqueness
            let bestSelector = null;
            let bestPriority = 999;
            
            for (const strategy of strategies) {
                try {
                    const count = await page.locator(strategy.selector).count();
                    if (count === 1 && strategy.priority < bestPriority) {
                        bestSelector = strategy;
                        bestPriority = strategy.priority;
                    }
                } catch (e) {
                    // Invalid selector, skip
                }
            }
            
            // Store result
            const result = {
                label: el.label.substring(0, 50),
                id: el.id || 'N/A',
                name: el.name || 'N/A',
                tagName: el.tagName,
                type: el.type || 'N/A',
                role: el.role || 'N/A',
                ariaControls: el.ariaControls || 'N/A',
                class: el.class ? el.class.substring(0, 40) : 'N/A',
                bestSelector: bestSelector ? bestSelector.selector : 'NO UNIQUE SELECTOR FOUND',
                selectorType: bestSelector ? bestSelector.type : 'none',
                allStrategies: strategies.map(s => `[${s.type}] ${s.selector}`)
            };
            
            results.generalTab.push(result);
            
            // Console output
            const status = bestSelector ? '✅' : '❌';
            console.log(`${status} [${(i+1).toString().padStart(3)}] ${el.tagName.toUpperCase().padEnd(8)} | ${el.label.substring(0, 40)}`);
            if (el.id !== 'N/A') console.log(`     ID: ${el.id}`);
            if (bestSelector) {
                console.log(`     ✓ UNIQUE: ${bestSelector.selector}`);
                console.log(`     Strategy: ${bestSelector.type}`);
            } else {
                console.log(`     ⚠️  No unique selector found`);
            }
            console.log('');
        }
        
        // Switch to Items tab
        console.log('\n' + '=' .repeat(90));
        console.log('ITEMS TAB - GENERATING UNIQUE SELECTORS');
        console.log('=' .repeat(90) + '\n');
        
        try {
            const itemsTab = page.getByText('2 Items');
            await itemsTab.click();
            await page.waitForTimeout(2000);
            console.log('✅ Switched to Items tab\n');
        } catch (e) {
            console.log('❌ Could not switch to Items tab\n');
        }
        
        // Scroll Items tab
        await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }));
        await page.waitForTimeout(2000);
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
        await page.waitForTimeout(1000);
        
        // Extract Items tab elements
        const itemsElements = await page.evaluate(() => {
            const elements = [];
            const allInputsSelects = document.querySelectorAll('input, select, textarea');
            
            allInputsSelects.forEach((el) => {
                const rect = el.getBoundingClientRect();
                const isVisible = rect.width > 0 && rect.height > 0;
                
                if (!isVisible) return;
                
                const attrs = {
                    id: el.id || null,
                    name: el.name || null,
                    type: el.type || null,
                    role: el.getAttribute('role') || null,
                    ariaControls: el.getAttribute('aria-controls') || null,
                    ariaLabel: el.getAttribute('aria-label') || null,
                    placeholder: el.placeholder || null,
                    class: el.className || null,
                    tagName: el.tagName.toLowerCase()
                };
                
                let label = '';
                if (attrs.id) {
                    const labelEl = document.querySelector(`label[for="${attrs.id}"]`);
                    if (labelEl) label = labelEl.textContent.trim();
                }
                
                elements.push({
                    ...attrs,
                    label: label || 'N/A'
                });
            });
            
            return elements;
        });
        
        // Process Items tab elements
        for (let i = 0; i < itemsElements.length; i++) {
            const el = itemsElements[i];
            
            const strategies = [];
            
            if (el.id) {
                strategies.push({
                    type: 'id-only',
                    selector: `#${el.id}`,
                    priority: 1
                });
            }
            
            if (el.role && el.ariaControls) {
                const classSelector = el.class ? `.${el.class.split(' ')[0]}` : '';
                strategies.push({
                    type: 'aria-combo',
                    selector: `${el.tagName}${classSelector}[role="${el.role}"][aria-controls="${el.ariaControls}"]`,
                    priority: 3
                });
            }
            
            if (el.class && el.role) {
                const mainClass = el.class.split(' ').filter(c => c.length > 3)[0];
                if (mainClass) {
                    strategies.push({
                        type: 'class-role',
                        selector: `${el.tagName}.${mainClass}[role="${el.role}"]`,
                        priority: 4
                    });
                }
            }
            
            if (el.name) {
                strategies.push({
                    type: 'name-attr',
                    selector: `${el.tagName}[name="${el.name}"]`,
                    priority: 5
                });
            }
            
            let bestSelector = null;
            let bestPriority = 999;
            
            for (const strategy of strategies) {
                try {
                    const count = await page.locator(strategy.selector).count();
                    if (count === 1 && strategy.priority < bestPriority) {
                        bestSelector = strategy;
                        bestPriority = strategy.priority;
                    }
                } catch (e) {}
            }
            
            const result = {
                label: el.label.substring(0, 50),
                id: el.id || 'N/A',
                name: el.name || 'N/A',
                tagName: el.tagName,
                type: el.type || 'N/A',
                role: el.role || 'N/A',
                ariaControls: el.ariaControls || 'N/A',
                bestSelector: bestSelector ? bestSelector.selector : 'NO UNIQUE SELECTOR FOUND',
                selectorType: bestSelector ? bestSelector.type : 'none'
            };
            
            results.itemsTab.push(result);
            
            const status = bestSelector ? '✅' : '❌';
            console.log(`${status} [${(i+1).toString().padStart(3)}] ${el.tagName.toUpperCase().padEnd(8)} | ${el.label.substring(0, 40)}`);
            if (el.id !== 'N/A') console.log(`     ID: ${el.id}`);
            if (bestSelector) {
                console.log(`     ✓ UNIQUE: ${bestSelector.selector}`);
                console.log(`     Strategy: ${bestSelector.type}`);
            }
            console.log('');
        }
        
        // Save results
        fs.writeFileSync('unique-selectors-report.json', JSON.stringify(results, null, 2));
        
        // Generate Page Object code
        let pageObjectCode = '// GENERAL TAB - UNIQUE SELECTORS\n';
        results.generalTab.forEach(el => {
            if (el.bestSelector !== 'NO UNIQUE SELECTOR FOUND' && el.label !== 'N/A') {
                const varName = el.label
                    .replace(/[^a-zA-Z0-9 ]/g, '')
                    .split(' ')
                    .map((word, idx) => idx === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                    .join('');
                const suffix = el.tagName === 'select' ? '_Dropdown' : '_Input';
                pageObjectCode += `this.${varName}${suffix} = page.locator('${el.bestSelector}');\n`;
            }
        });
        
        pageObjectCode += '\n// ITEMS TAB - UNIQUE SELECTORS\n';
        results.itemsTab.forEach(el => {
            if (el.bestSelector !== 'NO UNIQUE SELECTOR FOUND' && el.label !== 'N/A') {
                const varName = el.label
                    .replace(/[^a-zA-Z0-9 ]/g, '')
                    .split(' ')
                    .map((word, idx) => idx === 0 ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                    .join('');
                const suffix = el.tagName === 'select' ? '_Dropdown' : '_Input';
                pageObjectCode += `this.${varName}${suffix} = page.locator('${el.bestSelector}');\n`;
            }
        });
        
        fs.writeFileSync('generated-page-object-selectors.js', pageObjectCode);
        
        console.log('\n' + '=' .repeat(90));
        console.log('✅ RESULTS SAVED:');
        console.log('   📄 unique-selectors-report.json - Full details with all strategies');
        console.log('   📄 generated-page-object-selectors.js - Ready-to-use page object code');
        console.log('=' .repeat(90));
        
        // Statistics
        const generalUnique = results.generalTab.filter(e => e.bestSelector !== 'NO UNIQUE SELECTOR FOUND').length;
        const itemsUnique = results.itemsTab.filter(e => e.bestSelector !== 'NO UNIQUE SELECTOR FOUND').length;
        
        console.log(`\n📊 Summary:`);
        console.log(`   General Tab: ${generalUnique}/${results.generalTab.length} unique selectors found`);
        console.log(`   Items Tab:   ${itemsUnique}/${results.itemsTab.length} unique selectors found`);
        
        await page.waitForTimeout(10000);
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        console.error(error.stack);
    } finally {
        await browser.close();
    }
}

generateUniqueSelectors();
