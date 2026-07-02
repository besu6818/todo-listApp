# 🚀 How to Run Your React To-Do List App

## Method 1: Using Terminal/Command Prompt

### Step 1: Open Terminal
1. Press `Win + R`
2. Type `cmd` and press Enter
3. Or use the integrated terminal in VS Code (`Ctrl + ~`)

### Step 2: Navigate to Project Directory
```bash
cd C:\Users\hp\OneDrive\Desktop\reactAPP\to-do-list
```

### Step 3: Start the App
```bash
npm start
```

### Step 4: View in Browser
- The app will automatically open at: http://localhost:3000
- If it doesn't open automatically, manually open your browser and go to: http://localhost:3000

### To Stop the App
- Press `Ctrl + C` in the terminal
- Type `Y` when asked to terminate

---

## Method 2: Using VS Code (Easiest)

1. Open VS Code
2. Open the folder: `C:\Users\hp\OneDrive\Desktop\reactAPP\to-do-list`
3. Press `` Ctrl + ` `` to open terminal
4. Type: `npm start`
5. Press Enter
6. Wait for the app to open in your browser

---

## ⚠️ Troubleshooting

### If Port 3000 is Already in Use:
```bash
# You'll see a message asking to run on another port
# Press Y to run on port 3001 or another available port
```

### If You Get Errors:
```bash
# Clear cache and reinstall
npm cache clean --force
npm install
npm start
```

---

## 📝 Useful Commands

- **Start app**: `npm start`
- **Build for production**: `npm run build`
- **Run tests**: `npm test`
- **Stop app**: `Ctrl + C` in terminal
