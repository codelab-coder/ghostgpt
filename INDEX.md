# GhostGPT - Complete Documentation Index

Welcome to GhostGPT! This index will help you find exactly what you need.

## 🚀 Getting Started

**New to GhostGPT?** Start here:

1. **[QUICKSTART.md](QUICKSTART.md)** - Get running in 5 minutes
2. **[INSTALLATION.md](INSTALLATION.md)** - Detailed setup guide
3. **[README.md](README.md)** - Project overview and features

## 📚 Documentation

### For Users
- **[README.md](README.md)** - Complete project overview, features, and usage
- **[QUICKSTART.md](QUICKSTART.md)** - Fast setup guide (5 minutes)
- **[INSTALLATION.md](INSTALLATION.md)** - Step-by-step installation with troubleshooting

### For Developers
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System design and technical architecture
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete project breakdown
- **[KIRO_USAGE.md](KIRO_USAGE.md)** - How Kiro IDE was used in development

### For Hackathon Judges
- **[DEVPOST.md](DEVPOST.md)** - Hackathon submission text
- **[README.md](README.md)** - Feature overview
- **[KIRO_USAGE.md](KIRO_USAGE.md)** - Kiro IDE integration details

## 🎯 Quick Links by Topic

### Installation & Setup
- [Prerequisites](INSTALLATION.md#system-requirements)
- [Quick Install](QUICKSTART.md#installation-3-steps)
- [Environment Variables](INSTALLATION.md#4-configure-environment-variables)
- [Troubleshooting](INSTALLATION.md#troubleshooting)

### Features
- [Possession Mode](README.md#-possession-mode)
- [Séance Mode](README.md#-séance-mode)
- [Haunted Fusion](README.md#-haunted-fusion-frankenstein-feature)
- [MCP Tools](ARCHITECTURE.md#backend-architecture)

### Technical Details
- [Tech Stack](README.md#-tech-stack)
- [Architecture](ARCHITECTURE.md#system-overview)
- [File Structure](PROJECT_SUMMARY.md#-project-structure)
- [Data Flow](ARCHITECTURE.md#data-flow)

### Kiro IDE
- [Vibe Coding](KIRO_USAGE.md#1-vibe-coding)
- [Spec-Driven Development](KIRO_USAGE.md#2-spec-driven-development)
- [Steering Guidelines](KIRO_USAGE.md#3-steering-guidelines)
- [Agent Hooks](KIRO_USAGE.md#4-agent-hooks)

### Frankenstein Category
- [Why Frankenstein?](README.md#-the-frankenstein-elements)
- [Technology Fusion](DEVPOST.md#how-we-built-it)
- [Category Alignment](PROJECT_SUMMARY.md#-frankenstein-category-alignment)

## 📁 File Reference

### Configuration Files
```
package.json          - Dependencies and scripts
tsconfig.json         - TypeScript configuration
tailwind.config.js    - Tailwind with ghost theme
next.config.js        - Next.js configuration
.env.example          - Environment variables template
```

### Source Code
```
app/page.tsx          - Main page
app/layout.tsx        - Root layout
app/globals.css       - Ghost theme styles
app/api/chat/         - OpenAI integration
app/api/fusion/       - File merging
app/api/mcp/          - MCP tools
```

### Components
```
components/ChatInterface.tsx   - Chat UI
components/GhostHeader.tsx     - Animated header
components/ModeSelector.tsx    - Mode switching
components/FileUpload.tsx      - File handling
```

### Libraries
```
lib/fusion.ts         - File merging logic
lib/mcp-tools.ts      - External integrations
lib/retrieval.ts      - Document search
```

### Kiro IDE Files
```
.kiro/main.spec                        - Project specification
.kiro/steering/frankenstein-category.md - Category guidelines
.kiro/steering/ghostgpt-guidelines.md   - Development guidelines
.kiro/hooks/auto-test-on-save.json     - Auto-testing hook
.kiro/hooks/generate-component.json    - Component generator
```

## 🎓 Learning Paths

### Path 1: Quick Demo (5 minutes)
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Run `npm install && npm run dev`
3. Try all three modes
4. Done!

### Path 2: Understanding the Project (15 minutes)
1. Read [README.md](README.md)
2. Review [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)
3. Check [ARCHITECTURE.md](ARCHITECTURE.md)
4. Explore the code

### Path 3: Kiro IDE Deep Dive (30 minutes)
1. Read [KIRO_USAGE.md](KIRO_USAGE.md)
2. Review `.kiro/main.spec`
3. Check steering files in `.kiro/steering/`
4. Test the hooks in `.kiro/hooks/`
5. Try generating a component

### Path 4: Hackathon Submission (10 minutes)
1. Read [DEVPOST.md](DEVPOST.md)
2. Review [README.md](README.md) for features
3. Check [KIRO_USAGE.md](KIRO_USAGE.md) for Kiro integration
4. Run the demo

## 🔍 Find by Question

**"How do I install it?"**
→ [QUICKSTART.md](QUICKSTART.md) or [INSTALLATION.md](INSTALLATION.md)

**"What does it do?"**
→ [README.md](README.md#-features)

**"How does it work?"**
→ [ARCHITECTURE.md](ARCHITECTURE.md)

**"Why Frankenstein category?"**
→ [README.md](README.md#-the-frankenstein-elements)

**"How was Kiro IDE used?"**
→ [KIRO_USAGE.md](KIRO_USAGE.md)

**"What's the tech stack?"**
→ [README.md](README.md#-tech-stack)

**"How do I contribute?"**
→ [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) + [ARCHITECTURE.md](ARCHITECTURE.md)

**"What's included?"**
→ [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md#-whats-included)

**"How do I submit to Devpost?"**
→ [DEVPOST.md](DEVPOST.md)

**"I'm getting errors!"**
→ [INSTALLATION.md](INSTALLATION.md#troubleshooting)

## 📊 Documentation Stats

- **Total Documentation Files**: 9
- **Total Pages**: ~50+ pages of content
- **Code Files**: 20+
- **Configuration Files**: 6
- **Kiro Files**: 5

## 🎯 Documentation Quality

Each document serves a specific purpose:

| Document | Purpose | Audience | Length |
|----------|---------|----------|--------|
| QUICKSTART.md | Fast setup | Everyone | Short |
| INSTALLATION.md | Detailed setup | Users | Medium |
| README.md | Overview | Everyone | Long |
| ARCHITECTURE.md | Technical design | Developers | Long |
| PROJECT_SUMMARY.md | Complete breakdown | Everyone | Long |
| KIRO_USAGE.md | Kiro integration | Developers | Long |
| DEVPOST.md | Hackathon submission | Judges | Medium |
| INDEX.md | Navigation | Everyone | Medium |
| LICENSE | Legal | Everyone | Short |

## 🔗 External Resources

- **Next.js Docs**: https://nextjs.org/docs
- **OpenAI API**: https://platform.openai.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **TypeScript**: https://www.typescriptlang.org/docs

## 📝 Notes

- All documentation is in Markdown format
- Code examples use syntax highlighting
- Links are relative for offline access
- Documentation is version-controlled with code

## 🎉 Ready to Start?

Choose your path:
- **Just want to run it?** → [QUICKSTART.md](QUICKSTART.md)
- **Want to understand it?** → [README.md](README.md)
- **Want to modify it?** → [ARCHITECTURE.md](ARCHITECTURE.md)
- **Want to submit it?** → [DEVPOST.md](DEVPOST.md)

---

**Happy Haunting!** 👻

*Complete documentation for GhostGPT - Kiroween Hackathon 2024*
