# GhostGPT Installation Guide

## System Requirements

### Minimum Requirements
- **Node.js**: 18.0 or higher
- **npm**: 9.0 or higher (or yarn 1.22+)
- **RAM**: 2GB minimum
- **Disk Space**: 500MB for dependencies
- **Browser**: Modern browser with ES6+ support (Chrome, Firefox, Safari, Edge)

### Recommended Requirements
- **Node.js**: 20.0 or higher
- **RAM**: 4GB or more
- **Internet**: For OpenAI API calls (optional)

## Step-by-Step Installation

### 1. Install Node.js
If you don't have Node.js installed:

**Windows/Mac**:
- Download from [nodejs.org](https://nodejs.org/)
- Run the installer
- Verify installation:
```bash
node --version
npm --version
```

**Linux**:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Clone the Repository
```bash
git clone <repository-url>
cd ghostgpt
```

Or download and extract the ZIP file.

### 3. Install Dependencies
```bash
npm install
```

This will install:
- Next.js and React
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI SDK
- Lucide React (icons)

**Troubleshooting**: If you encounter errors:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 4. Configure Environment Variables

Create a `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your favorite text editor:
```env
OPENAI_API_KEY=sk-your-actual-api-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Getting an OpenAI API Key**:
1. Go to [platform.openai.com](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new secret key
5. Copy and paste into `.env`

**Note**: GhostGPT works without an API key (demo mode), but features will be limited.

### 5. Run the Development Server
```bash
npm run dev
```

You should see:
```
▲ Next.js 14.0.4
- Local:        http://localhost:3000
- Ready in 2.3s
```

### 6. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

You should see the GhostGPT interface with floating ghost animations!

## Production Build

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

The production build is optimized and faster than development mode.

## Docker Installation (Optional)

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t ghostgpt .
docker run -p 3000:3000 --env-file .env ghostgpt
```

## Troubleshooting

### Port 3000 Already in Use
```bash
# Use a different port
PORT=3001 npm run dev
```

### TypeScript Errors
```bash
# Rebuild TypeScript
npm run build
```

### Missing Dependencies
```bash
# Reinstall all dependencies
npm install
```

### OpenAI API Errors
- Check your API key is correct in `.env`
- Verify you have credits in your OpenAI account
- The app will work in demo mode without a key

### Animation Performance Issues
- Close other browser tabs
- Disable browser extensions
- Use a modern browser (Chrome/Firefox recommended)

## Verification Checklist

After installation, verify:
- [ ] Server starts without errors
- [ ] Page loads at localhost:3000
- [ ] Ghost animations are visible
- [ ] Mode selector buttons work
- [ ] Chat interface accepts input
- [ ] Messages appear in chat (even in demo mode)

## Development with Kiro IDE

If using Kiro IDE:

1. **Open Project**: File → Open Folder → Select ghostgpt directory
2. **Install Dependencies**: Kiro will prompt to run `npm install`
3. **Start Dev Server**: Use the integrated terminal or Kiro's run commands
4. **Agent Hooks**: Check the Agent Hooks panel for automation
5. **Steering Files**: Review `.kiro/steering/` for guidelines

## Next Steps

Once installed:
1. Read `README.md` for feature overview
2. Check `.kiro/main.spec` for project structure
3. Explore the three modes: Possession, Séance, Fusion
4. Review `DEVPOST.md` for project background
5. Start building your own ghost-themed features!

## Support

If you encounter issues:
1. Check this guide's troubleshooting section
2. Review error messages in the terminal
3. Check browser console for client-side errors
4. Ensure all prerequisites are met
5. Try the demo mode (without API key)

---

**Happy Haunting!** 👻
