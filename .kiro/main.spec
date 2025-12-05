# GhostGPT - Kiroween Hackathon Spec

## Overview
GhostGPT is a Frankenstein-category project that fuses multiple AI technologies into a unified ghost-themed assistant.

## Requirements

### Core Features
1. **Possession Mode**: Transform user text into spooky versions using OpenAI
2. **Séance Mode**: Retrieve knowledge from documents using WebAssembly-based search
3. **Haunted Fusion**: Merge two files intelligently (Frankenstein feature)

### Technical Stack
- Next.js 14 with App Router
- TypeScript for type safety
- Tailwind CSS with custom ghost theme
- Framer Motion for animations
- OpenAI API integration
- MCP tools for external data

### UI Requirements
- Dark, haunted aesthetic with purple/green color scheme
- Floating ghost animations
- Glowing effects on interactive elements
- Mode selector with three distinct modes
- Chat interface with message history

## Implementation Tasks

### Phase 1: Foundation
- [x] Set up Next.js project structure
- [x] Configure TypeScript and Tailwind
- [x] Create base layout and global styles
- [x] Implement ghost theme colors and animations

### Phase 2: Core Components
- [x] Build GhostHeader with floating animations
- [x] Create ModeSelector component
- [x] Implement ChatInterface with message handling
- [x] Add loading states and error handling

### Phase 3: AI Integration
- [x] Set up OpenAI API route
- [x] Implement Possession Mode prompts
- [x] Implement Séance Mode prompts
- [x] Implement Fusion Mode prompts

### Phase 4: Advanced Features
- [x] Create MCP tools system
- [x] Build retrieval engine with WebAssembly simulation
- [x] Implement file fusion logic
- [x] Add graceful degradation for missing API keys

### Phase 5: Polish
- [ ] Add file upload for Séance Mode
- [ ] Enhance animations and transitions
- [ ] Add sound effects (optional)
- [ ] Performance optimization

## Success Criteria
- All three modes functional
- Smooth animations without performance issues
- Works with or without OpenAI API key
- Responsive design
- Clear Frankenstein theme throughout
