# 👻 GhostGPT - 5-Minute Quickstart

Get GhostGPT running in 5 minutes or less!

## Prerequisites Check

Do you have Node.js installed?
```bash
node --version
```

If you see a version number (18.0+), you're good! If not, install from [nodejs.org](https://nodejs.org/)

## Installation (3 steps)

### Step 1: Install Dependencies
```bash
npm install
```
⏱️ Takes ~2 minutes

### Step 2: Create Environment File
```bash
cp .env.example .env
```
⏱️ Takes 5 seconds

**Optional**: Add your OpenAI API key to `.env`
```env
OPENAI_API_KEY=sk-your-key-here
```
*Note: App works without this in demo mode!*

### Step 3: Start the Server
```bash
npm run dev
```
⏱️ Takes ~10 seconds

## Open and Test

1. Open browser: **http://localhost:3000**
2. You should see floating ghosts and "GhostGPT" title
3. Try each mode:
   - **Possession Mode**: Type "Hello world" → Get spooky version
   - **Séance Mode**: Ask "What is AI?" → Get mystical answer
   - **Haunted Fusion**: Describe two files → Get merge strategy

## Troubleshooting

### Port 3000 in use?
```bash
PORT=3001 npm run dev
```

### Installation errors?
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Can't see animations?
- Use Chrome, Firefox, or Edge
- Enable JavaScript
- Disable browser extensions

## What's Next?

- Read `README.md` for full feature overview
- Check `KIRO_USAGE.md` to learn about Kiro IDE integration
- Review `DEVPOST.md` for hackathon submission details
- Explore the code in `app/`, `components/`, and `lib/`

## Demo Mode

Without an OpenAI API key, GhostGPT runs in demo mode:
- ✅ All UI features work
- ✅ Animations and interactions work
- ✅ Shows demo responses
- ❌ No real AI text generation

To enable full AI features, add your OpenAI API key to `.env`

## Quick Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Start production server

# Type checking
npx tsc --noEmit     # Check TypeScript types
```

## File Structure at a Glance

```
ghostgpt/
├── app/              # Next.js pages and API routes
├── components/       # React components
├── lib/              # Utility libraries
├── .kiro/            # Kiro IDE files (spec, hooks, steering)
└── public/           # Static assets
```

## Key Features to Try

1. **Mode Switching**: Click the three mode buttons
2. **Chat Interface**: Type messages and see responses
3. **Animations**: Watch the floating ghosts
4. **Theme**: Notice the purple/green ghost colors
5. **Responsive**: Try resizing your browser

## Success Indicators

✅ Server starts without errors  
✅ Page loads at localhost:3000  
✅ Ghost animations are visible  
✅ Mode buttons are clickable  
✅ Chat accepts input  
✅ Messages appear with animations  

If all these work, you're ready to go! 🎉

## Need Help?

- Check `INSTALLATION.md` for detailed setup
- Review `PROJECT_SUMMARY.md` for complete overview
- Read error messages in terminal
- Check browser console (F12) for client errors

---

**Total Time**: ~5 minutes  
**Difficulty**: Easy  
**Result**: Fully functional ghost assistant! 👻
