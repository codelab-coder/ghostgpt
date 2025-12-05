# GhostGPT Testing Guide

## Testing Overview

GhostGPT includes multiple testing approaches to ensure quality and functionality.

## Quick Test (2 minutes)

After installation, verify basic functionality:

```bash
# 1. Start the server
npm run dev

# 2. Open browser
# http://localhost:3000

# 3. Check these items:
✓ Page loads without errors
✓ Ghost animations are visible
✓ Three mode buttons appear
✓ Chat interface is present
✓ Can type in input field
```

## Manual Testing Checklist

### Visual Tests

**Header**
- [ ] GhostGPT title is visible
- [ ] Ghost icons float up and down
- [ ] Purple glow effect on ghosts
- [ ] Subtitle shows "Your Haunted AI Assistant"
- [ ] Kiroween Hackathon text visible

**Mode Selector**
- [ ] Three mode buttons visible
- [ ] Icons display correctly (Skull, Book, Zap)
- [ ] Hover effect works (scale up)
- [ ] Click changes active mode
- [ ] Active mode has glow effect
- [ ] Mode descriptions visible

**Chat Interface**
- [ ] Chat area has purple border
- [ ] Input field accepts text
- [ ] Send button visible
- [ ] Placeholder text changes with mode

### Functional Tests

**Possession Mode**
```
Test Case 1: Basic transformation
1. Select "Possession Mode"
2. Type: "Hello world"
3. Click Send
Expected: Spooky version of text appears

Test Case 2: Long text
1. Type a paragraph
2. Click Send
Expected: Entire paragraph transformed

Test Case 3: Special characters
1. Type: "Hello! How are you?"
2. Click Send
Expected: Handles punctuation correctly
```

**Séance Mode**
```
Test Case 1: Simple question
1. Select "Séance Mode"
2. Type: "What is AI?"
3. Click Send
Expected: Mystical answer appears

Test Case 2: Knowledge retrieval
1. Upload a text file (future)
2. Ask question about content
Expected: Retrieves relevant information

Test Case 3: Complex query
1. Type multi-part question
2. Click Send
Expected: Comprehensive mystical answer
```

**Haunted Fusion**
```
Test Case 1: Text fusion
1. Select "Haunted Fusion"
2. Describe two text snippets
3. Click Send
Expected: Explanation of how to merge

Test Case 2: Code fusion
1. Describe two code files
2. Click Send
Expected: Intelligent merge strategy

Test Case 3: API endpoint
1. POST to /api/fusion
2. Send two file contents
Expected: Merged result returned
```

### Animation Tests

**Performance**
- [ ] Animations run smoothly (60fps)
- [ ] No lag when typing
- [ ] Transitions are smooth
- [ ] Page doesn't freeze

**Interactions**
- [ ] Hover effects work
- [ ] Click animations trigger
- [ ] Messages slide in smoothly
- [ ] Loading spinner appears

### API Tests

**Chat Endpoint**
```bash
# Test with curl
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello","mode":"possession"}'

Expected: JSON response with transformed text
```

**Fusion Endpoint**
```bash
curl -X POST http://localhost:3000/api/fusion \
  -H "Content-Type: application/json" \
  -d '{"file1":"const a = 1","file2":"const b = 2","strategy":"smart"}'

Expected: JSON with fused content
```

**MCP Endpoint**
```bash
# List tools
curl http://localhost:3000/api/mcp

# Execute tool
curl -X POST http://localhost:3000/api/mcp \
  -H "Content-Type: application/json" \
  -d '{"toolName":"fetch_weather","params":{"location":"Transylvania"}}'

Expected: Tool execution result
```

## TypeScript Testing

```bash
# Check for type errors
npx tsc --noEmit

Expected: No errors (or only minor warnings)
```

## Browser Compatibility

Test in multiple browsers:

**Chrome/Edge (Chromium)**
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

**Firefox**
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

**Safari**
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

## Responsive Testing

Test at different screen sizes:

**Desktop (1920x1080)**
- [ ] Layout looks good
- [ ] All elements visible
- [ ] Proper spacing

**Tablet (768x1024)**
- [ ] Layout adapts
- [ ] Touch interactions work
- [ ] Readable text

**Mobile (375x667)**
- [ ] Layout stacks properly
- [ ] Touch targets large enough
- [ ] Scrolling works

## Error Handling Tests

**No API Key**
```
1. Remove OPENAI_API_KEY from .env
2. Restart server
3. Try each mode
Expected: Demo responses, no crashes
```

**Network Error**
```
1. Disconnect internet
2. Try sending message
Expected: Graceful error message
```

**Invalid Input**
```
1. Send empty message
Expected: Nothing happens or validation message

2. Send very long message (10000+ chars)
Expected: Handles gracefully
```

## Performance Tests

**Load Time**
```
1. Open DevTools Network tab
2. Refresh page
3. Check metrics

Expected:
- First paint < 1s
- Interactive < 2s
- Full load < 3s
```

**Memory Usage**
```
1. Open DevTools Performance tab
2. Use app for 5 minutes
3. Check memory

Expected:
- No memory leaks
- Stable memory usage
- No excessive allocations
```

## Accessibility Tests

**Keyboard Navigation**
- [ ] Tab through all interactive elements
- [ ] Enter key sends message
- [ ] Escape key clears input (future)

**Screen Reader**
- [ ] Alt text on images
- [ ] ARIA labels on buttons
- [ ] Semantic HTML structure

**Color Contrast**
- [ ] Text readable on backgrounds
- [ ] Meets WCAG AA standards
- [ ] High contrast mode works

## Kiro IDE Tests

**Hooks**
```
1. Open project in Kiro IDE
2. Modify a .tsx file
3. Save file

Expected: Auto-test hook runs TypeScript check
```

**Steering**
```
1. Ask Kiro to create new component
2. Check if it follows ghost theme

Expected: Component uses ghost colors and style
```

**Spec**
```
1. Open .kiro/main.spec
2. Verify checkboxes match implementation

Expected: All core features marked complete
```

## Integration Tests

**Full User Flow**
```
1. Open app
2. Select Possession Mode
3. Type message
4. Send
5. Receive response
6. Switch to Séance Mode
7. Ask question
8. Receive answer
9. Switch to Fusion Mode
10. Request merge
11. Get strategy

Expected: All steps work smoothly
```

## Regression Tests

After making changes, verify:

- [ ] All three modes still work
- [ ] Animations still smooth
- [ ] No new console errors
- [ ] TypeScript still compiles
- [ ] API endpoints still respond
- [ ] Styling still correct

## Automated Testing (Future)

```javascript
// Example Jest test
describe('ChatInterface', () => {
  it('renders without crashing', () => {
    render(<ChatInterface mode="possession" />)
    expect(screen.getByPlaceholderText(/enter text/i)).toBeInTheDocument()
  })

  it('sends message on button click', async () => {
    render(<ChatInterface mode="possession" />)
    const input = screen.getByPlaceholderText(/enter text/i)
    const button = screen.getByRole('button')
    
    fireEvent.change(input, { target: { value: 'Hello' } })
    fireEvent.click(button)
    
    await waitFor(() => {
      expect(screen.getByText(/hello/i)).toBeInTheDocument()
    })
  })
})
```

## Test Results Template

```
Date: ___________
Tester: ___________
Version: ___________

Visual Tests:        [ ] Pass  [ ] Fail
Functional Tests:    [ ] Pass  [ ] Fail
Animation Tests:     [ ] Pass  [ ] Fail
API Tests:           [ ] Pass  [ ] Fail
Browser Compat:      [ ] Pass  [ ] Fail
Responsive:          [ ] Pass  [ ] Fail
Error Handling:      [ ] Pass  [ ] Fail
Performance:         [ ] Pass  [ ] Fail
Accessibility:       [ ] Pass  [ ] Fail

Notes:
_________________________________
_________________________________
_________________________________
```

## Bug Reporting

If you find issues:

1. **Describe the bug**: What happened?
2. **Steps to reproduce**: How to trigger it?
3. **Expected behavior**: What should happen?
4. **Screenshots**: Visual evidence
5. **Environment**: Browser, OS, Node version
6. **Console errors**: Any error messages?

## Testing Best Practices

1. **Test in clean state**: Clear cache, fresh install
2. **Test edge cases**: Empty input, very long input, special chars
3. **Test error paths**: No API key, network errors, invalid data
4. **Test performance**: Use for extended period
5. **Test accessibility**: Keyboard only, screen reader
6. **Test responsiveness**: Multiple screen sizes
7. **Test browsers**: Chrome, Firefox, Safari, Edge

---

**Testing ensures GhostGPT is production-ready and provides a great user experience!** 👻
