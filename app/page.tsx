'use client'

import { useState } from 'react'
import ChatInterface from '@/components/ChatInterface'
import ModeSelector from '@/components/ModeSelector'
import GhostHeader from '@/components/GhostHeader'

export type GhostMode = 'possession' | 'seance' | 'fusion'

export default function Home() {
  const [mode, setMode] = useState<GhostMode>('possession')

  return (
    <main className="min-h-screen p-8">
      <GhostHeader />
      <ModeSelector currentMode={mode} onModeChange={setMode} />
      <ChatInterface mode={mode} />
    </main>
  )
}
