# GhostGPT Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        GhostGPT                              │
│                  Frankenstein Category                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
        ┌─────────────────────────────────────────┐
        │         Next.js 14 App Router           │
        │         (TypeScript + Tailwind)         │
        └─────────────────────────────────────────┘
                              │
        ┌─────────────────────┴─────────────────────┐
        │                                           │
        ▼                                           ▼
┌──────────────┐                           ┌──────────────┐
│   Frontend   │                           │   Backend    │
│  Components  │                           │  API Routes  │
└──────────────┘                           └──────────────┘
```

## Frontend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    app/page.tsx                         │
│                   (Main Page)                           │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ GhostHeader  │ │ ModeSelector │ │ChatInterface │
│              │ │              │ │              │
│ - Floating   │ │ - 3 Modes    │ │ - Messages   │
│   ghosts     │ │ - Icons      │ │ - Input      │
│ - Title      │ │ - Selection  │ │ - Loading    │
└──────────────┘ └──────────────┘ └──────────────┘
                                          │
                                          ▼
                                  ┌──────────────┐
                                  │ FileUpload   │
                                  │              │
                                  │ - Drag/Drop  │
                                  │ - Preview    │
                                  └──────────────┘
```

## Backend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   API Routes                            │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│ /api/chat    │ │ /api/fusion  │ │  /api/mcp    │
│              │ │              │ │              │
│ - OpenAI     │ │ - File merge │ │ - Tools list │
│ - 3 modes    │ │ - Strategies │ │ - Execute    │
└──────────────┘ └──────────────┘ └──────────────┘
        │               │               │
        ▼               ▼               ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   OpenAI     │ │ lib/fusion   │ │lib/mcp-tools │
│     API      │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘
```

## Data Flow

### Possession Mode Flow
```
User Input
    │
    ▼
ChatInterface
    │
    ▼
POST /api/chat
    │
    ▼
OpenAI API (system prompt: "spookify")
    │
    ▼
Spooky Response
    │
    ▼
ChatInterface (display with animation)
```

### Séance Mode Flow
```
User Question
    │
    ▼
ChatInterface
    │
    ▼
POST /api/chat
    │
    ├─→ OpenAI API (system prompt: "mystical")
    │
    └─→ lib/retrieval (document search)
    │
    ▼
Mystical Answer
    │
    ▼
ChatInterface (display with animation)
```

### Haunted Fusion Flow
```
Two Files
    │
    ▼
POST /api/fusion
    │
    ▼
lib/fusion.ts
    │
    ├─→ Detect file types
    ├─→ Choose strategy
    └─→ Merge content
    │
    ▼
Fused File
    │
    ▼
Return to user
```

## Technology Stack Layers

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                    │
│  - Framer Motion (animations)                           │
│  - Tailwind CSS (styling)                               │
│  - Lucide React (icons)                                 │
└─────────────────────────────────────────────────────────┘
                        │
┌─────────────────────────────────────────────────────────┐
│                   Application Layer                      │
│  - React Components                                     │
│  - TypeScript                                           │
│  - Next.js App Router                                   │
└─────────────────────────────────────────────────────────┘
                        │
┌─────────────────────────────────────────────────────────┐
│                     Business Logic                       │
│  - lib/fusion.ts (file merging)                         │
│  - lib/retrieval.ts (search)                            │
│  - lib/mcp-tools.ts (integrations)                      │
└─────────────────────────────────────────────────────────┘
                        │
┌─────────────────────────────────────────────────────────┐
│                   External Services                      │
│  - OpenAI API (GPT-3.5-turbo)                           │
│  - WebAssembly (simulated)                              │
│  - MCP Tools (weather, grimoire, etc.)                  │
└─────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
app/layout.tsx (Root)
    │
    └─→ app/page.tsx (Home)
            │
            ├─→ GhostHeader
            │       └─→ Ghost icons (animated)
            │
            ├─→ ModeSelector
            │       ├─→ Possession button
            │       ├─→ Séance button
            │       └─→ Fusion button
            │
            └─→ ChatInterface
                    ├─→ Message list
                    │       ├─→ User messages
                    │       └─→ Assistant messages
                    │
                    ├─→ FileUpload (conditional)
                    │
                    └─→ Input + Send button
```

## State Management

```
┌─────────────────────────────────────────────────────────┐
│                    app/page.tsx                         │
│                                                         │
│  State: mode (possession | seance | fusion)             │
│                                                         │
│  Passed to: ModeSelector, ChatInterface                 │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                 ChatInterface.tsx                       │
│                                                         │
│  State: messages[], input, loading                      │
│                                                         │
│  Effects: API calls, message updates                    │
└─────────────────────────────────────────────────────────┘
```

## File Organization

```
ghostgpt/
│
├── app/                    # Next.js App Router
│   ├── api/               # API endpoints
│   │   ├── chat/          # OpenAI integration
│   │   ├── fusion/        # File merging
│   │   └── mcp/           # MCP tools
│   ├── globals.css        # Ghost theme
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
│
├── components/            # React components
│   ├── ChatInterface.tsx  # Main chat UI
│   ├── FileUpload.tsx     # File handling
│   ├── GhostHeader.tsx    # Animated header
│   └── ModeSelector.tsx   # Mode switching
│
├── lib/                   # Business logic
│   ├── fusion.ts          # File merging algorithms
│   ├── mcp-tools.ts       # External tool integrations
│   └── retrieval.ts       # Document search
│
├── .kiro/                 # Kiro IDE files
│   ├── hooks/             # Automation
│   ├── steering/          # Guidelines
│   └── main.spec          # Project spec
│
└── public/                # Static assets
    └── ghost-icon.svg     # Logo
```

## Frankenstein Elements

### 1. Technology Fusion
```
Next.js ──┐
OpenAI ───┤
WASM ─────┼──→ GhostGPT (Unified Experience)
MCP ──────┤
Framer ───┘
```

### 2. Feature Fusion
```
Text Transform ──┐
Knowledge ───────┼──→ Three Modes in One Interface
File Merge ──────┘
```

### 3. Paradigm Fusion
```
Cloud AI ────┐
Local Proc ──┼──→ Hybrid AI System
Retrieval ───┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Development                          │
│                                                         │
│  npm run dev → localhost:3000                           │
│  Hot reload, TypeScript checking                        │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                    Production                           │
│                                                         │
│  npm run build → Optimized bundle                       │
│  npm start → Production server                          │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│                    Deployment                           │
│                                                         │
│  Vercel / Netlify / Docker                              │
│  Environment variables configured                       │
└─────────────────────────────────────────────────────────┘
```

## Security Considerations

```
┌─────────────────────────────────────────────────────────┐
│                    API Keys                             │
│                                                         │
│  - Stored in .env (not committed)                       │
│  - Server-side only (not exposed to client)             │
│  - Graceful degradation if missing                      │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    File Upload                          │
│                                                         │
│  - Client-side validation                               │
│  - File type restrictions                               │
│  - Size limits (future enhancement)                     │
└─────────────────────────────────────────────────────────┘
```

## Performance Optimizations

1. **Code Splitting**: Next.js automatic code splitting
2. **Lazy Loading**: Components loaded on demand
3. **Animation Performance**: Framer Motion optimized
4. **API Caching**: Response caching (future)
5. **Image Optimization**: Next.js Image component (future)

## Scalability

```
Current: Single server, stateless
    │
    ▼
Future: 
    ├─→ Load balancer
    ├─→ Multiple app servers
    ├─→ Redis for session storage
    ├─→ Database for document storage
    └─→ CDN for static assets
```

## Monitoring & Debugging

```
Development:
    ├─→ Browser DevTools
    ├─→ Next.js error overlay
    ├─→ TypeScript compiler
    └─→ Kiro IDE hooks (auto-test)

Production:
    ├─→ Server logs
    ├─→ Error tracking (Sentry, etc.)
    ├─→ Performance monitoring
    └─→ Analytics
```

---

This architecture demonstrates the Frankenstein theme by assembling multiple technologies into a cohesive, functional system - just like Dr. Frankenstein's creature!
