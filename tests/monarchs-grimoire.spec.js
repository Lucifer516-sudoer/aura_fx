import { test, expect } from '@playwright/test';

test.describe('Monarch\'s Grimoire - Advanced Trading Journal', () => {
  
  test.beforeEach(async ({ page }) => {
    // Clear localStorage to start fresh
    await page.goto('http://localhost:5173');
    await page.evaluate(() => {
      localStorage.clear();
    });
    
    // Reload to ensure clean state
    await page.reload();
    
    // Wait for the loading screen to finish
    await page.waitForTimeout(3500);
  });

  test('should display Hunter Setup modal on first launch', async ({ page }) => {
    // Check if Hunter Setup modal appears
    await expect(page.locator('text=HUNTER RANK INITIATION')).toBeVisible();
    await expect(page.locator('text=SYSTEM ACTIVATION PROTOCOL')).toBeVisible();
    
    // Check form fields
    await expect(page.locator('input[name="hunterName"]')).toBeVisible();
    await expect(page.locator('input[name="initialBalance"]')).toBeVisible();
    await expect(page.locator('select[name="currency"]')).toBeVisible();
    await expect(page.locator('input[name="riskPercentage"]')).toBeVisible();
  });

  test('should complete Hunter Setup successfully', async ({ page }) => {
    // Fill out Hunter Setup form
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.selectOption('select[name="currency"]', 'USD');
    await page.fill('input[name="riskPercentage"]', '2');
    
    // Submit the form
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Check that setup modal closes and main app appears
    await expect(page.locator('text=HUNTER RANK INITIATION')).not.toBeVisible();
    await expect(page.locator('text=MONARCH\'S GRIMOIRE')).toBeVisible();
    await expect(page.locator('text=HUNTER\'S OVERVIEW')).toBeVisible();
  });

  test('should display comprehensive dashboard after setup', async ({ page }) => {
    // Complete hunter setup first
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Wait for dashboard to load
    await page.waitForTimeout(1000);
    
    // Check dashboard elements
    await expect(page.locator('text=HUNTER\'S OVERVIEW')).toBeVisible();
    await expect(page.locator('text=POWER LEVEL FLUCTUATION')).toBeVisible();
    await expect(page.locator('text=SYSTEM STATUS')).toBeVisible();
    
    // Check advanced analytics
    await expect(page.locator('text=HUNTER STATUS WINDOW')).toBeVisible();
    await expect(page.locator('text=PERFORMANCE METRICS')).toBeVisible();
    await expect(page.locator('text=MONSTER KILL STATISTICS')).toBeVisible();
    
    // Check if chart canvas is present
    await expect(page.locator('.power-level-chart canvas')).toBeVisible();
    
    // Verify hunter profile data is displayed
    await expect(page.locator('text=Test Hunter')).toBeVisible();
    await expect(page.locator('text=$10,000.00')).toBeVisible();
  });

  test('should open and validate trade entry modal', async ({ page }) => {
    // Setup hunter first
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Navigate to journal
    await page.click('text=ARCHIVE');
    await page.waitForTimeout(500);
    
    // Click "LOG NEW RAID" button
    await page.click('button:has-text("LOG NEW RAID")');
    
    // Check that trade entry modal opens
    await expect(page.locator('text=NEW QUEST LOG')).toBeVisible();
    await expect(page.locator('text=RAID INFORMATION')).toBeVisible();
    await expect(page.locator('text=ARCHITECT\'S CHECKLIST')).toBeVisible();
    
    // Check form fields
    await expect(page.locator('input[name="pair"]')).toBeVisible();
    await expect(page.locator('input[name="entryPrice"]')).toBeVisible();
    await expect(page.locator('input[name="lotSize"]')).toBeVisible();
    await expect(page.locator('select[name="orderType"]')).toBeVisible();
    
    // Check trade status options
    await expect(page.locator('text=ACTIVE DUNGEON')).toBeVisible();
    await expect(page.locator('text=CLEARED DUNGEON')).toBeVisible();
    
    // Check screenshot upload area
    await expect(page.locator('text=UPLOAD PROOF OF CONQUEST')).toBeVisible();
  });

  test('should validate checklist requirement before saving trade', async ({ page }) => {
    // Setup and open trade modal
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    await page.click('text=ARCHIVE');
    await page.click('button:has-text("LOG NEW RAID")');
    
    // Fill in basic trade data
    await page.fill('input[name="pair"]', 'EUR/USD');
    await page.fill('input[name="entryPrice"]', '1.0850');
    await page.fill('input[name="lotSize"]', '0.1');
    
    // Check that save button is initially disabled
    const saveButton = page.locator('button:has-text("SAVE LOG")');
    await expect(saveButton).toBeDisabled();
    
    // Check some checklist items
    const checkboxes = page.locator('.checklist-checkbox');
    const count = await checkboxes.count();
    
    // Check all but one checkbox
    for (let i = 0; i < count - 1; i++) {
      await checkboxes.nth(i).check();
    }
    
    // Save button should still be disabled
    await expect(saveButton).toBeDisabled();
    
    // Check the last checkbox
    await checkboxes.last().check();
    
    // Now save button should be enabled
    await expect(saveButton).toBeEnabled();
  });

  test('should access and modify checklist through customize button', async ({ page }) => {
    // Setup and open trade modal
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    await page.click('text=ARCHIVE');
    await page.click('button:has-text("LOG NEW RAID")');
    
    // Click customize checklist button
    await page.click('button:has-text("CUSTOMIZE")');
    
    // Check that checklist manager opens
    await expect(page.locator('text=ARCHITECT\'S GRIMOIRE')).toBeVisible();
    await expect(page.locator('text=CUSTOMIZE YOUR TRADE SETUP')).toBeVisible();
    await expect(page.locator('text=CURRENT CHECKLIST ITEMS')).toBeVisible();
    
    // Check that default items are present
    await expect(page.locator('text=Market Analysis Completed')).toBeVisible();
    await expect(page.locator('text=Risk Assessment Calculated')).toBeVisible();
    
    // Test adding a new item
    await page.fill('input[placeholder*="NEW CHECKLIST ITEM"]', 'Custom Risk Check');
    await page.click('button:has-text("ADD STEP")');
    
    // Save the customized checklist
    await page.click('button:has-text("SAVE PROTOCOL")');
    
    // Check for success notification
    await expect(page.locator('text=CHECKLIST PROTOCOL UPDATED')).toBeVisible();
  });

  test('should create and save a complete trade', async ({ page }) => {
    // Setup hunter
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Open trade modal
    await page.click('text=ARCHIVE');
    await page.click('button:has-text("LOG NEW RAID")');
    
    // Fill in trade details
    await page.fill('input[name="pair"]', 'EUR/USD');
    await page.fill('input[name="entryPrice"]', '1.0850');
    await page.fill('input[name="exitPrice"]', '1.0920');
    await page.fill('input[name="stopLoss"]', '1.0800');
    await page.fill('input[name="takeProfit"]', '1.0950');
    await page.fill('input[name="lotSize"]', '0.1');
    await page.selectOption('select[name="orderType"]', 'buy');
    
    // Set as closed trade
    await page.click('input[value="closed"]');
    
    // Fill exit details
    await page.fill('input[name="exitPrice"]', '1.0920');
    
    // Add strategy tags and notes
    await page.fill('input[name="strategyTags"]', 'Breakout, Trend Following');
    await page.fill('textarea[name="notes"]', 'Great breakout trade following the strategy perfectly.');
    
    // Complete all checklist items
    const checkboxes = page.locator('.checklist-checkbox');
    const count = await checkboxes.count();
    for (let i = 0; i < count; i++) {
      await checkboxes.nth(i).check();
    }
    
    // Save the trade
    await page.click('button:has-text("SAVE LOG")');
    
    // Check for success notification
    await expect(page.locator('text=NEW RAID LOGGED TO ARCHIVE')).toBeVisible();
    
    // Verify trade appears in journal
    await expect(page.locator('text=EUR/USD')).toBeVisible();
  });

  test('should navigate between screens and maintain data', async ({ page }) => {
    // Setup hunter
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Test navigation to Archive
    await page.click('text=ARCHIVE');
    await expect(page.locator('text=MONARCH\'S ARCHIVE')).toBeVisible();
    
    // Test navigation back to Overview
    await page.click('text=OVERVIEW');
    await expect(page.locator('text=HUNTER\'S OVERVIEW')).toBeVisible();
    
    // Verify hunter name persists
    await expect(page.locator('text=Test Hunter')).toBeVisible();
  });

  test('should filter and sort trades in journal', async ({ page }) => {
    // Setup hunter
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Navigate to journal
    await page.click('text=ARCHIVE');
    
    // Check filter options
    await expect(page.locator('text=FILTER BY:')).toBeVisible();
    await expect(page.locator('button:has-text("ALL RAIDS")')).toBeVisible();
    await expect(page.locator('button:has-text("VICTORIES")')).toBeVisible();
    await expect(page.locator('button:has-text("DEFEATS")')).toBeVisible();
    await expect(page.locator('button:has-text("RECENT")')).toBeVisible();
    
    // Check sort options
    await expect(page.locator('text=SORT BY:')).toBeVisible();
    await expect(page.locator('button:has-text("DATE")')).toBeVisible();
    await expect(page.locator('button:has-text("P/L")')).toBeVisible();
    await expect(page.locator('button:has-text("PAIR")')).toBeVisible();
    
    // Test filter functionality
    await page.click('button:has-text("VICTORIES")');
    // Should show only winning trades (sample data should have some)
    
    await page.click('button:has-text("ALL RAIDS")');
    // Should show all trades again
  });

  test('should display correct analytics data', async ({ page }) => {
    // Setup hunter
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Check analytics sections on dashboard
    await expect(page.locator('text=HUNTER STATUS WINDOW')).toBeVisible();
    await expect(page.locator('text=PERFORMANCE METRICS')).toBeVisible();
    await expect(page.locator('text=MONSTER KILL STATISTICS')).toBeVisible();
    
    // Check hunter profile data
    await expect(page.locator('text=Hunter Name:')).toBeVisible();
    await expect(page.locator('text=Level:')).toBeVisible();
    await expect(page.locator('text=Experience Points:')).toBeVisible();
    
    // Check power statistics
    await expect(page.locator('text=Current Mana:')).toBeVisible();
    await expect(page.locator('text=Total Power Gained:')).toBeVisible();
    await expect(page.locator('text=Power Growth:')).toBeVisible();
    
    // Check battle statistics
    await expect(page.locator('text=Raids Completed:')).toBeVisible();
    await expect(page.locator('text=Active Dungeons:')).toBeVisible();
    await expect(page.locator('text=Victory Rate:')).toBeVisible();
    
    // Check performance metrics
    await expect(page.locator('text=Average Victory Loot:')).toBeVisible();
    await expect(page.locator('text=Risk/Reward Ratio:')).toBeVisible();
    await expect(page.locator('text=Profit Factor:')).toBeVisible();
  });

  test('should show correct chart height and not grow infinitely', async ({ page }) => {
    // Setup hunter
    await page.fill('input[name="hunterName"]', 'Test Hunter');
    await page.fill('input[name="initialBalance"]', '10000');
    await page.fill('input[name="riskPercentage"]', '2');
    await page.click('button:has-text("INITIATE HUNTER PROTOCOL")');
    
    // Get initial chart height
    const chartElement = page.locator('.power-level-chart');
    await expect(chartElement).toBeVisible();
    
    const initialHeight = await chartElement.evaluate(el => el.offsetHeight);
    
    // Wait a bit and check height again
    await page.waitForTimeout(2000);
    const secondHeight = await chartElement.evaluate(el => el.offsetHeight);
    
    // Height should be the same (not growing)
    expect(secondHeight).toBe(initialHeight);
    
    // Height should be reasonable (around 400px based on our CSS)
    expect(initialHeight).toBeGreaterThan(350);
    expect(initialHeight).toBeLessThan(550);
  });

});