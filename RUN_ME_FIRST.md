# 🚀 GhostGPT - Quick Start Guide

## ⚡ Get Running in 3 Minutes

### Step 1: Install Dependencies (1 minute)
```bash
npm install
```

### Step 2: Configure Environment (30 seconds)
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your OpenAI API key (optional)
# OPENAI_API_KEY=sk-your-key-here
```

**Note**: The app works without an API key in demo mode!

### Step 3: Start the Server (30 seconds)
```bash
npm run dev
```

### Step 4: Open Your Browser (30 seconds)
Navigate to: **http://localhost:3000**

## 🎭 Test All Three Modes

### 👤 Test Possession Mode
1. Click "Possession Mode" in the sidebar
2. Type: "The cat sat on the mat"
3. Watch it transform into spooky prose!

### 📚 Test Séance Mode
1. Click "Séance Mode"
2. Ask: "What is JavaScript?"
3. Receive mystical wisdom from the spirits!

### ⚡ Test Haunted Fusion
1. Click "Haunted Fusion"
2. Paste two code snippets or text passages
3. Watch them merge with Frankenstein stitches!

## 🐛 Troubleshooting

### Port 3000 already in use?
```bash
# Use a different port
npm run dev -- -p 3001
```

### Dependencies won't install?
```bash
# Clear cache and try again
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors?
```bash
# Check for type errors
npx tsc --noEmit
```

### Build fails?
```bash
# Try building
npm run build
```

## 📚 Next Steps

1. **Read the docs**: Check `README.md` for full documentation
2. **Explore the code**: Start with `app/page.tsx`
3. **Try Kiro features**: Check `.kiro/` folder for specs and hooks
4. **Deploy it**: See `DEPLOYMENT.md` for deployment options
5. **Contribute**: Read `CONTRIBUTING.md` to add features

## 🎃 Quick Architecture Overview

```
ghostgpt/
├── app/
│   ├── api/           # API routes (chat, fusion, mcp)
│   ├── page.tsx       # Main page
│   └── layout.tsx     # Root layout
├── components/        # React components
├── lib/              # Utilities and logic
├── .kiro/            # Kiro IDE integration
└── public/           # Static assets
```

## 🔑 Environment Variables

```bash
# Required for full functionality
OPENAI_API_KEY=sk-...

# Optional
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🎨 Ghost Theme Colors

Use these in your code:
- `ghost-dark`: #0a0a0f
- `ghost-purple`: #6b46c1
- `ghost-green`: #10b981
- `ghost-glow`: #8b5cf6

## 📖 Documentation Files

- `README.md` - Main documentation
- `INSTALLATION.md` - Detailed setup
- `ARCHITECTURE.md` - System design
- `TESTING.md` - Testing guide
- `DEPLOYMENT.md` - Deploy to production
- `KIRO_USAGE.md` - Kiro IDE features
- `DEVPOST.md` - Hackathon submission
- `CONTRIBUTING.md` - How to contribute

## 🎯 Key Features

✅ Three AI modes (Ghost, Possession, Fusion)  
✅ WASM-powered file merging  
✅ MCP tools integration  
✅ Smooth ghost animations  
✅ Works without API key (demo mode)  
✅ Mobile responsive  
✅ Dark theme only (spooky!)  

## 🏆 Hackathon Category

**Frankenstein** - Fusing multiple technologies:
1. Next.js (web framework)
2. OpenAI (cloud AI)
3. WebAssembly (performance)
4. MCP Tools (integrations)
5. Framer Motion (animations)

## 💡 Pro Tips

- Use the "Generate Ghost Component" hook in Kiro
- Check `.kiro/steering/` for coding guidelines
- All components use Framer Motion for animations
- Error messages maintain the ghost theme
- Demo mode is fully functional without API key

## 🎬 Demo Mode vs Full Mode

### Demo Mode (No API Key)
- Shows theatrical demo responses
- Guides users to configure API key
- All UI features work
- Perfect for testing interface

### Full Mode (With API Key)
- Real OpenAI responses
- True text transformation
- Actual AI-powered fusion
- Full functionality

## ⚡ Quick Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run linter

# Type checking
npx tsc --noEmit     # Check types

# Testing
# (Manual testing - see TESTING.md)
```

## 🎃 Ready to Haunt!

Your GhostGPT is now ready to spook! If you encounter any issues:

1. Check this guide first
2. Read `TROUBLESHOOTING.md` (if exists)
3. Check the documentation files
4. Open an issue on GitHub

---

*"It's alive! ALIVE!"* ⚡🧟👻

**Have fun haunting with GhostGPT!**
