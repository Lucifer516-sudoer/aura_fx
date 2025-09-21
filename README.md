# 🗡️ Monarch's Grimoire - Solo Leveling Trading Journal

A professional-grade Forex trading journal with Solo Leveling RPG theme, designed for traders who want to track their performance like a Hunter leveling up in dungeons.

![Solo Leveling Theme](https://img.shields.io/badge/Theme-Solo%20Leveling-blue) ![Trading Journal](https://img.shields.io/badge/Type-Trading%20Journal-green) ![React](https://img.shields.io/badge/Built%20with-React-61dafb)

## 🌟 Features Overview

### 🎮 **Hunter Profile System**
- **Initial Setup**: Set your starting "mana" (balance), risk tolerance, and hunter name
- **Level System**: Your hunter level increases based on profit (1000 units = 1 level)
- **Experience Points**: Gain XP from profits, lose from losses
- **Profile Modification**: Edit your hunter profile including initial balance adjustments

### ⚔️ **Trade Logging (Dungeon Raids)**
- **Complete Trade Details**: Entry/Exit prices, lot sizes, stop loss, take profit
- **Order Types**: Buy = Hunter Strike, Sell = Shadow Strike
- **Trade Status**: Open trades = Active Dungeons, Closed = Completed Raids
- **Auto P&L Calculation**: Automatic profit/loss calculations
- **Strategy Tags**: Tag your trades with strategy notes
- **Screenshots**: Upload trade screenshots for reference

### 📊 **Advanced Analytics Dashboard**
- **Hunter's Status Window**: RPG-styled performance metrics
- **Win Rate & Streaks**: Track victory rates and longest winning/losing streaks
- **Profit Factor**: Calculate risk/reward ratios
- **Monster Kill Stats**: Performance by currency pair
- **Monthly Heatmaps**: Visual representation of monthly performance
- **Equity Curves**: Track your "power level" progression over time

### 🧠 **Psychology Journal (Mental Warfare)**
- **Mood Tracking**: Pre/post-trade mood on 1-10 scale
- **Emotional States**: 12 different emotion markers
- **Market Sentiment**: Track your perception of market conditions
- **Confidence & Risk Tolerance**: Monitor psychological metrics
- **Lessons Learned**: Document insights and improvements

### 💰 **Mana Management System**
- **Deposits**: Add funds as "Mana Infusions"
- **Withdrawals**: Remove funds as "Mana Extractions"
- **Balance Tracking**: Separate trading P&L from deposits/withdrawals
- **Transaction History**: Complete record of all balance changes

### 📈 **Enhanced Visualizations**
- **Hunter's Level Progression**: Equity curve showing growth
- **Raid Success Rate**: Monthly performance heatmap
- **Battle Efficiency**: Day-of-week performance analysis
- **Risk/Reward Analysis**: Comprehensive efficiency metrics

### 📋 **Export & Reports**
- **Comprehensive Reports**: Full trading journal exports
- **CSV Data**: Export trades, psychology entries, transactions
- **Hunter's Raid Reports**: Professional trading summaries
- **Multiple Formats**: TXT summaries and CSV data files

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd solo_levelling
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📖 How to Use

### 🎯 **First Time Setup**

1. **Hunter Initiation Protocol**
   - On first launch, you'll see the Hunter Setup modal
   - Enter your hunter name (trader alias)
   - Set your initial balance (starting mana)
   - Choose your currency
   - Set risk percentage per trade (recommended: 1-3%)
   - Click "INITIATE HUNTER PROTOCOL"

### 🏠 **Dashboard Overview**

The dashboard is your Hunter's Status Window showing:
- **Current Mana**: Your account balance
- **Hunter Level**: Based on total profits (1000 units = 1 level)
- **Power Statistics**: Win rate, total trades, growth percentage
- **Action Buttons**: Quick access to all features

**Dashboard Action Buttons:**
- **🔧 EDIT PROFILE**: Modify hunter settings (including initial balance)
- **💰 MANA MANAGEMENT**: Add/remove funds (deposits/withdrawals)
- **🧠 MINDSET JOURNAL**: Record psychological state
- **📊 EXPORT REPORTS**: Generate trading reports

### ⚔️ **Logging Trades (Raids)**

1. **Navigate to Archive** (Journal tab)
2. **Click "NEW RAID" button**
3. **Fill in trade details:**
   - Currency Pair (Monster type)
   - Entry Price & Time
   - Stop Loss (Escape route)
   - Take Profit (Loot target)
   - Lot Size (Attack power)
   - Order Type: Buy (Hunter Strike) or Sell (Shadow Strike)
   - For closed trades: Exit price & time
   - Notes and strategy tags

4. **Complete the Ritual Checklist:**
   - Check off all preparation steps
   - Customize checklist items if needed
   - All items must be checked to save

5. **Save the Raid**

### 💰 **Managing Your Balance**

#### **For Trading P&L**: Trades automatically update your balance
#### **For Deposits/Withdrawals**:
1. Click **"MANA MANAGEMENT"** on dashboard
2. Choose transaction type:
   - **Mana Infusion** (Deposit): Adding funds to account
   - **Mana Extraction** (Withdrawal): Removing funds
3. Enter amount and description
4. Click **"EXECUTE INFUSION/EXTRACTION"**

#### **For Initial Balance Changes**:
1. Click **"EDIT PROFILE"** on dashboard
2. Modify the "Initial Mana Reserves" field
3. **⚠️ Warning**: This affects growth calculations
4. Use for corrections only - use Mana Management for regular deposits

### 🧠 **Psychology Journal**

1. Click **"MINDSET JOURNAL"** on dashboard
2. **Track your mental state:**
   - Pre-raid mood (1-10 scale)
   - Post-raid mood (1-10 scale)
   - Select emotion tags that apply
   - Rate confidence and risk tolerance
   - Note market sentiment perception

3. **Document insights:**
   - Lessons learned
   - Areas for improvement
   - Tomorrow's goals
   - Additional notes

4. Click **"SAVE TO ARCHIVE"**

### 📊 **Viewing Analytics**

**Dashboard Analytics include:**
- **Hunter Status Window**: Profile and power statistics
- **Performance Metrics**: Win rates, streaks, profit factors
- **Monster Kill Statistics**: Performance by currency pair
- **Advanced Charts**: Equity curves, heatmaps, day analysis

### 📋 **Exporting Data**

1. Click **"EXPORT REPORTS"** on dashboard
2. **Choose report type:**
   - **Comprehensive Report**: Everything included
   - **Raid Data Only**: Just trading records
   - **Psychology Journal**: Mental state data
   - **Mana Transactions**: Deposit/withdrawal history

3. **Set filters:**
   - Date range
   - Include open/closed trades
   - Include psychology/transaction data

4. Click **"GENERATE REPORTS"**
   - Files will download automatically
   - Multiple CSV files for comprehensive reports

## 🎨 **Customization Options**

### **Checklist Customization**
- In trade entry modal, click "CUSTOMIZE PROTOCOL"
- Add, remove, or reorder checklist items
- Changes apply to all future trades

### **Currency Options**
- Supported: USD, EUR, GBP, JPY, CHF, CAD, AUD
- Change in profile editor affects all displays

### **Risk Management**
- Set risk percentage in profile (0.1% - 10%)
- Used for position sizing calculations

## 💾 **Data Storage**

- **Local Storage**: All data stored in browser localStorage
- **Data Safety**: Export regularly to backup your data
- **Data Persistence**: Data survives browser restarts
- **Privacy**: No data sent to external servers

### **Clearing Data**
To start fresh:
```javascript
// Open browser console and run:
localStorage.clear();
// Then refresh the page
```

## 🎮 **Solo Leveling Terminology**

| Trading Term | Solo Leveling Term | Description |
|-------------|-------------------|-------------|
| Account Balance | Mana Reserves | Your available trading capital |
| Trades | Raids/Dungeons | Individual trading positions |
| Profit | Loot/XP | Money gained from successful trades |
| Loss | Injury/Damage | Money lost from failed trades |
| Buy Order | Hunter Strike | Long position |
| Sell Order | Shadow Strike | Short position |
| Stop Loss | Escape Route | Risk management exit |
| Take Profit | Loot Target | Profit taking level |
| Lot Size | Attack Power | Position size |
| Win Rate | Victory Rate | Percentage of profitable trades |
| Drawdown | Injury Meter | Peak-to-trough decline |
| Currency Pairs | Monster Types | Trading instruments |
| Deposits | Mana Infusion | Adding funds |
| Withdrawals | Mana Extraction | Removing funds |

## 🛠️ **Development**

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run Playwright tests
```

### **Testing**
```bash
npx playwright test  # Run all tests
npx playwright test --ui  # Run with UI
```

## 🔧 **Troubleshooting**

### **Common Issues**

1. **Hunter Setup not appearing**
   - Clear localStorage and refresh
   - Check browser console for errors

2. **Trades not saving**
   - Ensure all checklist items are checked
   - Verify all required fields are filled

3. **Charts not displaying**
   - Need at least one closed trade for most charts
   - Check if trades have valid dates

4. **Export not working**
   - Ensure you have trades to export
   - Check browser's download settings

### **Browser Compatibility**
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support  
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## 🎯 **Best Practices**

1. **Regular Backups**: Export your data weekly
2. **Consistent Logging**: Log every trade immediately
3. **Psychology Tracking**: Journal daily, not just after trades
4. **Checklist Discipline**: Always complete the ritual checklist
5. **Balance Management**: Use proper categories for deposits vs trading
6. **Profile Updates**: Only change initial balance for corrections

## 🆘 **Support**

If you encounter issues:
1. Check this README first
2. Clear browser cache and localStorage
3. Check browser console for error messages
4. Ensure you're using a supported browser

## 📄 **License**

This project is for educational and personal use. Solo Leveling theme and terminology are used for entertainment purposes.

---

**Happy Trading, Hunter! May your raids be profitable and your level-ups frequent! ⚔️✨**