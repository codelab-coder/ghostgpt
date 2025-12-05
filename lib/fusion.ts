// Haunted Fusion - Frankenstein feature
// Merges two files or code snippets into one unified creation

export interface FusionInput {
  file1: string
  file2: string
  strategy?: 'interleave' | 'append' | 'smart'
}

export function fuseFiles(input: FusionInput): string {
  const { file1, file2, strategy = 'smart' } = input

  switch (strategy) {
    case 'interleave':
      return interleaveContent(file1, file2)
    case 'append':
      return `${file1}\n\n/* === FUSION POINT === */\n\n${file2}`
    case 'smart':
      return smartFusion(file1, file2)
    default:
      return `${file1}\n${file2}`
  }
}

function interleaveContent(content1: string, content2: string): string {
  const lines1 = content1.split('\n')
  const lines2 = content2.split('\n')
  const result: string[] = []
  const maxLength = Math.max(lines1.length, lines2.length)

  for (let i = 0; i < maxLength; i++) {
    if (i < lines1.length) result.push(lines1[i])
    if (i < lines2.length) result.push(lines2[i])
  }

  return result.join('\n')
}

function smartFusion(content1: string, content2: string): string {
  // Detect if content is code or text
  const isCode1 = /^(import|export|function|class|const|let|var)/m.test(content1)
  const isCode2 = /^(import|export|function|class|const|let|var)/m.test(content2)

  if (isCode1 && isCode2) {
    // Merge code intelligently
    const imports1 = extractImports(content1)
    const imports2 = extractImports(content2)
    const body1 = removeImports(content1)
    const body2 = removeImports(content2)

    const mergedImports = [...new Set([...imports1, ...imports2])].join('\n')
    return `${mergedImports}\n\n${body1}\n\n/* === FUSED === */\n\n${body2}`
  }

  return `${content1}\n\n--- HAUNTED FUSION ---\n\n${content2}`
}

function extractImports(content: string): string[] {
  const importRegex = /^import .+$/gm
  return content.match(importRegex) || []
}

function removeImports(content: string): string {
  return content.replace(/^import .+$\n?/gm, '').trim()
}
