import { NextRequest, NextResponse } from 'next/server'
import { fuseFiles } from '@/lib/fusion'

export async function POST(req: NextRequest) {
  try {
    const { file1, file2, strategy } = await req.json()

    if (!file1 || !file2) {
      return NextResponse.json(
        { error: 'Both files are required for fusion' },
        { status: 400 }
      )
    }

    const fusedContent = fuseFiles({
      file1,
      file2,
      strategy: strategy || 'smart'
    })

    return NextResponse.json({
      success: true,
      fusedContent,
      message: '👻 The files have been fused in the spirit realm!'
    })
  } catch (error) {
    console.error('Fusion error:', error)
    return NextResponse.json(
      { error: 'Failed to fuse files', details: String(error) },
      { status: 500 }
    )
  }
}
