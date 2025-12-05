# 👻 Contributing to GhostGPT

Thank you for your interest in contributing to GhostGPT! Whether you're fixing bugs, adding features, or improving documentation, your help is appreciated.

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
```bash
git clone https://github.com/your-username/ghostgpt.git
cd ghostgpt
```

3. **Install dependencies**
```bash
npm install
```

4. **Create a branch**
```bash
git checkout -b feature/your-spooky-feature
```

## Development Guidelines

### Code Style

Follow the existing patterns:
- **TypeScript**: Use proper types, avoid `any`
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS with ghost theme colors
- **Comments**: Theatrical tone with ghost emojis 👻

### Ghost Theme Colors

Always use these custom colors:
```css
ghost-dark: #0a0a0f
ghost-purple: #6b46c1
ghost-green: #10b981
ghost-glow: #8b5cf6
```

### Naming Conventions

- **Components**: PascalCase (e.g., `GhostHeader.tsx`)
- **Utilities**: camelCase (e.g., `fuseFiles`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `POSSESSION_PROMPT`)
- **CSS Classes**: kebab-case (e.g., `spooky-border`)

## Adding New Features

### New AI Mode

1. Add mode to `ModeSelector.tsx`
2. Create prompt in `lib/ghost-prompts.ts`
3. Update API route in `app/api/chat/route.ts`
4. Add demo response in `lib/demo-responses.ts`
5. Update documentation

### New MCP Tool

1. Create tool in `lib/mcp-tools.ts`
2. Add type definitions
3. Implement error handling
4. Add tests
5. Document usage

### New Component

Use the "Generate Ghost Component" hook or follow this template:

```typescript
'use client'

import { motion } from 'framer-motion'

/**
 * 👻 YourComponent
 * 
 * Theatrical description of what this component does
 */
export default function YourComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="spooky-border bg-ghost-dark"
    >
      {/* Your haunted content */}
    </motion.div>
  )
}
```

## Testing

### Manual Testing

Test all three modes:
```bash
npm run dev
```

1. **Ghost Mode**: General conversation
2. **Possession Mode**: Text transformation
3. **Haunted Fusion**: File merging

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

## Commit Guidelines

Use conventional commits with ghost flair:

```bash
git commit -m "✨ feat: add spectral animation to chat bubbles"
git commit -m "🐛 fix: possession mode now preserves line breaks"
git commit -m "📚 docs: update haunted fusion examples"
git commit -m "🎨 style: improve ghost-glow effect"
git commit -m "⚡ perf: optimize WASM fusion engine"
```

Emoji guide:
- ✨ New feature
- 🐛 Bug fix
- 📚 Documentation
- 🎨 Styling
- ⚡ Performance
- 🧪 Tests
- 🔧 Configuration
- 👻 Ghost-specific changes

## Pull Request Process

1. **Update documentation** if needed
2. **Test thoroughly** in both demo and API modes
3. **Follow code style** guidelines
4. **Write clear PR description**:
   ```markdown
   ## 👻 What does this PR do?
   Brief description
   
   ## 🧪 How to test
   Steps to verify changes
   
   ## 📸 Screenshots (if UI changes)
   Before/after images
   ```

5. **Link related issues** if applicable

## Areas for Contribution

### High Priority
- 📁 File upload for Séance Mode
- 🎤 Voice input/output
- 🧪 Automated tests
- 🌐 Internationalization
- ♿ Accessibility improvements

### Medium Priority
- 🎨 More ghost animations
- 🔧 Additional MCP tools
- 📱 Mobile app version
- 🎮 Interactive tutorials
- 🎭 Custom ghost personalities

### Low Priority
- 🔊 Sound effects
- 🌈 Alternative themes
- 🏆 Achievement system
- 👥 Multiplayer séances
- 📊 Usage analytics

## Questions?

- Open an issue for bugs or feature requests
- Start a discussion for general questions
- Check existing issues before creating new ones

## Code of Conduct

- Be respectful and inclusive
- Keep it spooky but friendly
- Help others learn and grow
- Have fun building haunted tech!

---

*"We belong dead... but our code lives on!"* 🧟⚡

Thank you for contributing to GhostGPT! 👻
