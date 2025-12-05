# ⚠️ INSTALL NODE.JS - Required to Run GhostGPT

## 🚨 Current Problem

Your error messages show:
```
node : O termo 'node' não é reconhecido
Could not determine Node.js install directory
```

**Translation**: Node.js is not installed on your Windows system.

## ✅ Solution: Install Node.js (5 minutes)

### Step 1: Download Node.js

**Click this link**: 👉 https://nodejs.org/

You'll see two big green buttons:
- **LTS (Recommended)** ← Choose this one!
- Current

**Download the LTS version** (Long Term Support)

### Step 2: Run the Installer

1. Find the downloaded file (probably in Downloads folder)
   - File name: `node-v18.x.x-x64.msi` or similar
2. **Double-click** to run it
3. Click **"Next"** through the wizard
4. ✅ **Check** "Automatically install necessary tools"
5. Click **"Install"**
6. Wait for installation (2-3 minutes)
7. Click **"Finish"**

### Step 3: Restart PowerShell

**IMPORTANT**: Close your current PowerShell window and open a **NEW** one.

Node.js won't work in the old window!

### Step 4: Verify Installation

In the **NEW** PowerShell window:

```powershell
node --version
```

You should see: `v18.17.0` (or similar)

```powershell
npm --version
```

You should see: `9.6.7` (or similar)

## ✅ After Node.js is Installed

Run these commands in order:

```powershell
# 1. Navigate to your project
cd C:\Users\dinha\OneDrive\Documentos\ghostgpt

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
- event compiled client and server successfully
```

## 🌐 Open Your Browser

Navigate to: **http://localhost:3000**

You should see **GhostGPT with floating ghosts!** 👻

## 🐛 Still Having Issues?

### "npm install" fails
```powershell
# Clear cache and try again
npm cache clean --force
npm install
```

### Port 3000 already in use
```powershell
npm run dev -- -p 3001
```
Then visit http://localhost:3001

### PowerShell execution policy error
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## 📋 Quick Checklist

- [ ] Downloaded Node.js from https://nodejs.org/
- [ ] Ran the installer (chose LTS version)
- [ ] Closed old PowerShell, opened NEW one
- [ ] `node --version` shows version number
- [ ] `npm --version` shows version number
- [ ] `npm install` completed successfully
- [ ] `npm run dev` started server
- [ ] Browser shows GhostGPT at localhost:3000

## 🎯 Why You Need Node.js

Node.js is required because:
- **Next.js** runs on Node.js
- **npm** (package manager) comes with Node.js
- **Development server** needs Node.js
- **Build process** requires Node.js

Without Node.js, you can't run any JavaScript/TypeScript project!

## 💡 What Node.js Does

- **Runtime**: Executes JavaScript outside the browser
- **npm**: Installs packages (React, Next.js, etc.)
- **Build tools**: Compiles TypeScript, bundles code
- **Dev server**: Runs your app locally

## 🎊 After Installation

Once Node.js is installed, your GhostGPT will:
- ✅ Install all dependencies
- ✅ Start development server
- ✅ Compile TypeScript
- ✅ Run on localhost:3000
- ✅ Show beautiful ghost interface
- ✅ Work in all three modes

## 🚀 Next Steps After Node.js

1. ✅ Install Node.js (you're doing this now!)
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. ✅ Test all three modes
5. ✅ Configure OpenAI API key (optional)
6. ✅ Deploy to Vercel
7. ✅ Submit to hackathon!

---

## 📞 Quick Help

**Node.js download**: https://nodejs.org/  
**Choose**: LTS version (left button)  
**After install**: Close and reopen PowerShell  
**Verify**: `node --version` should work  

---

*"The creature awaits the spark of life... install Node.js to animate it!"* ⚡🧟

**Download now**: 👉 https://nodejs.org/
