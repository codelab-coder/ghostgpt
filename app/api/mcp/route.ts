import { NextRequest, NextResponse } from 'next/server'
import { executeMCPTool, mcpTools } from '@/lib/mcp-tools'

export async function GET() {
  // List available MCP tools
  return NextResponse.json({
    tools: mcpTools.map(tool => ({
      name: tool.name,
      description: tool.description
    }))
  })
}

export async function POST(req: NextRequest) {
  try {
    const { toolName, params } = await req.json()

    if (!toolName) {
      return NextResponse.json(
        { error: 'Tool name is required' },
        { status: 400 }
      )
    }

    const result = await executeMCPTool(toolName, params)

    return NextResponse.json({
      success: true,
      result,
      message: `👻 ${toolName} executed successfully`
    })
  } catch (error) {
    console.error('MCP tool error:', error)
    return NextResponse.json(
      { error: 'Failed to execute MCP tool', details: String(error) },
      { status: 500 }
    )
  }
}
