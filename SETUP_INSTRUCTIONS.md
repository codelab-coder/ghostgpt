# 🎃 GhostGPT - Complete Setup Instructions

## ⚠️ Prerequisites Installation

### Step 1: Install Node.js

**Windows Installation:**

1. **Download Node.js**
   - Visit: https://nodejs.org/
   - Download the **LTS version** (18.x or higher)
   - Choose "Windows Installer (.msi)"

2. **Run the Installer**
   - Double-click the downloaded file
   - Follow the installation wizard
   - ✅ Check "Automatically install necessary tools"
   - Click "Install"

3. **Verify Installation**
   Open a **new** PowerShell window and run:
   ```powershell
   node --version
   npm --version
   ```
   You should see version numbers (e.g., v18.17.0 and 9.6.7)

### Step 2: Install GhostGPT Dependencies

Once Node.js is installed:

```powershell
# Navigate to your project folder
cd C:\Users\dinha\OneDrive\Documentos\ghostgpt

# Install all dependencies
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI SDK
- Lucide React (icons)

### Step 3: Configure Environment

```powershell
# Copy the example environment file
copy .env.example .env

# Edit .env with your text editor
notepad .env
```

Add your OpenAI API key (optional):
```
OPENAI_API_KEY=sk-your-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Note**: The app works in demo mode without an API key!

### Step 4: Start Development Server

```powershell
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

### Step 5: Open in Browser

Navigate to: **http://localhost:3000**

You should see the GhostGPT interface with floating ghosts! 👻

## 🎭 Testing All Features

### Test Ghost Mode
1. Default mode when you open the app
2. Type: "Hello, ghost!"
3. Get a spooky response

### Test Possession Mode
1. Click "Possession Mode" in sidebar
2. Type: "The cat sat on the mat"
3. Watch it transform into haunted prose

### Test Haunted Fusion
1. Click "Haunted Fusion"
2. Paste two code snippets or text passages
3. See them merge with ⚡ <<SUTURE>> ⚡ markers

## 🐛 Troubleshooting

### "npm is not recognized"
- Restart your computer after installing Node.js
- Open a **new** PowerShell window
- Verify Node.js is in your PATH

### Port 3000 already in use
```powershell
npm run dev -- -p 3001
```
Then visit http://localhost:3001

### Dependencies fail to install
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and try again
rmdir /s /q node_modules
del package-lock.json
npm install
```

### TypeScript errors
```powershell
# Check for type errors
npx tsc --noEmit
```

### Build fails
```powershell
# Try building for production
npm run build
```

## 📦 What Gets Installed

When you run `npm install`, these packages are installed:

### Core Framework
- `next@^14.0.4` - React framework
- `react@^18.2.0` - UI library
- `react-dom@^18.2.0` - React DOM renderer

### AI Integration
- `openai@^4.20.1` - OpenAI API client

### UI & Animations
- `framer-motion@^10.16.16` - Smooth animations
- `lucide-react@^0.294.0` - Icon library

### Development Tools
- `typescript@^5.3.3` - Type checking
- `@types/node` - Node.js types
- `@types/react` - React types
- `@types/react-dom` - React DOM types

### Styling
- `tailwindcss@^3.3.6` - Utility CSS
- `autoprefixer@^10.4.16` - CSS prefixing
- `postcss@^8.4.32` - CSS processing

## 🚀 Available Commands

After installation:

```powershell
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type checking
npx tsc --noEmit
```

## 🎯 Quick Verification

After setup, verify everything works:

1. ✅ Node.js installed (`node --version`)
2. ✅ Dependencies installed (`npm install` completes)
3. ✅ Dev server starts (`npm run dev`)
4. ✅ Browser opens (http://localhost:3000)
5. ✅ Ghost interface loads
6. ✅ All three modes accessible
7. ✅ Animations work smoothly

## 📁 Project Structure

After installation, you'll have:

```
ghostgpt/
├── node_modules/          # Installed dependencies (auto-generated)
├── .next/                 # Build output (auto-generated)
├── app/                   # Next.js app directory
├── components/            # React components
├── lib/                   # Utility functions
├── public/                # Static assets
├── .kiro/                 # Kiro IDE integration
└── [config files]         # Various configuration
```

## 🎃 Getting OpenAI API Key (Optional)

For full functionality:

1. Visit: https://platform.openai.com/
2. Sign up or log in
3. Go to API Keys section
4. Create new secret key
5. Copy and paste into `.env` file

**Cost**: Pay-as-you-go, very affordable for testing
**Free Alternative**: Use demo mode (no key needed)

## 🌐 Deployment (After Testing)

Once everything works locally:

### Option 1: Vercel (Easiest)
```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: GitHub + Vercel
1. Push to GitHub
2. Visit vercel.com
3. Import your repository
4. Add OPENAI_API_KEY in settings
5. Deploy!

## 📚 Next Steps

1. ✅ Install Node.js
2. ✅ Run `npm install`
3. ✅ Configure `.env` (optional)
4. ✅ Run `npm run dev`
5. ✅ Test all three modes
6. ✅ Take screenshots
7. ✅ Record demo video
8. ✅ Deploy to Vercel
9. ✅ Submit to hackathon!

## 💡 Pro Tips

- Use **VS Code** for best development experience
- Install **Prettier** extension for code formatting
- Use **React Developer Tools** browser extension
- Keep dev server running while coding (hot reload)
- Check browser console for any errors

## 🎬 Demo Mode vs Full Mode

### Without API Key (Demo Mode)
- ✅ Full UI functionality
- ✅ Theatrical demo responses
- ✅ All animations work
- ✅ Perfect for testing interface
- ✅ Shows setup instructions

### With API Key (Full Mode)
- ✅ Real AI responses
- ✅ True text transformation
- ✅ Actual file fusion
- ✅ Full Possession Mode
- ✅ Complete Séance Mode

## 🆘 Need Help?

1. Check this guide first
2. Read `README.md` for details
3. See `TROUBLESHOOTING.md` (if exists)
4. Check documentation files
5. Open GitHub issue

## ✅ Installation Complete Checklist

Before moving forward:
- [ ] Node.js installed and verified
- [ ] npm working (`npm --version`)
- [ ] Dependencies installed (`npm install` successful)
- [ ] `.env` file created (optional)
- [ ] Dev server starts (`npm run dev`)
- [ ] Browser shows GhostGPT interface
- [ ] No console errors
- [ ] All three modes accessible
- [ ] Animations working smoothly

## 🎊 You're Ready!

Once all checkboxes are complete, your GhostGPT is **alive and haunting**! 

*"It's alive! ALIVE!"* ⚡🧟👻

---

**Need help?** Check the other documentation files:
- `RUN_ME_FIRST.md` - Quick start guide
- `README.md` - Full documentation
- `DEPLOYMENT.md` - Deploy to production
- `TESTING.md` - Testing guide

**Happy haunting!** 👻
