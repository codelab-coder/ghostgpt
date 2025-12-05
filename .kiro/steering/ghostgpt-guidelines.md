---
title: GhostGPT Development Guidelines
inclusion: always
---

# GhostGPT Steering Guidelines

## Project Overview
GhostGPT is a Kiroween Hackathon project in the Frankenstein category. It combines multiple AI technologies into a unified ghost-themed assistant.

## Vibe Coding Principles
When working on GhostGPT, maintain these vibes:
- **Spooky Aesthetic**: All UI elements should feel haunted and mysterious
- **Theatrical Tone**: Code comments and variable names can be dramatic
- **Playful Horror**: Balance scary themes with fun, accessible design

## Code Style
- Use TypeScript for type safety
- Prefer functional components with hooks
- Keep components small and focused
- Use Tailwind for styling with custom ghost theme colors

## Ghost Theme Colors
- `ghost-dark`: #0a0a0f (background)
- `ghost-purple`: #6b46c1 (primary)
- `ghost-green`: #10b981 (accent)
- `ghost-glow`: #8b5cf6 (highlights)

## Feature Development
### Possession Mode
- Transform user text into spooky versions
- Use dramatic language and supernatural metaphors
- Maintain original meaning while adding flair

### Séance Mode
- Retrieve information from uploaded documents
- Use WebAssembly for efficient vector search
- Present answers as "channeled knowledge"

### Haunted Fusion
- Merge two files intelligently
- Detect code vs text and apply appropriate strategies
- Preserve functionality while combining elements

## MCP Integration
- Use MCP tools for external data (weather, grimoires, etc.)
- Keep tool interfaces simple and well-documented
- Handle errors gracefully with ghostly messages

## Testing Approach
- Test each mode independently
- Verify API integrations work with and without keys
- Ensure UI animations don't impact performance

## Deployment Notes
- Requires Node.js 18+
- OpenAI API key optional (graceful degradation)
- Optimized for modern browsers with animation support
