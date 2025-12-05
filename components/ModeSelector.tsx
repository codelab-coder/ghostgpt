'use client'

import { motion } from 'framer-motion'
import { Skull, BookOpen, Zap } from 'lucide-react'
import type { GhostMode } from '@/app/page'

interface ModeSelectorProps {
  currentMode: GhostMode
  onModeChange: (mode: GhostMode) => void
}

export default function ModeSelector({ currentMode, onModeChange }: ModeSelectorProps) {
  const modes = [
    { id: 'possession' as GhostMode, name: 'Possession Mode', icon: Skull, desc: 'Spookify your text' },
    { id: 'seance' as GhostMode, name: 'Séance Mode', icon: BookOpen, desc: 'Retrieve knowledge' },
    { id: 'fusion' as GhostMode, name: 'Haunted Fusion', icon: Zap, desc: 'Merge files' },
  ]

  return (
    <div className="flex gap-4 justify-center mb-8">
      {modes.map((mode) => {
        const Icon = mode.icon
        const isActive = currentMode === mode.id
        
        return (
          <motion.button
            key={mode.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onModeChange(mode.id)}
            className={`p-6 rounded-lg spooky-border transition-all ${
              isActive ? 'ghost-glow bg-purple-900/30' : 'bg-purple-900/10'
            }`}
          >
            <Icon className={`w-8 h-8 mx-auto mb-2 ${isActive ? 'text-ghost-glow' : 'text-purple-400'}`} />
            <h3 className="font-bold text-lg">{mode.name}</h3>
            <p className="text-sm text-gray-400">{mode.desc}</p>
          </motion.button>
        )
      })}
    </div>
  )
}
