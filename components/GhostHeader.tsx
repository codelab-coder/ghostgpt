'use client'

import { motion } from 'framer-motion'
import { Ghost } from 'lucide-react'

export default function GhostHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-12"
    >
      <div className="flex items-center justify-center gap-4 mb-4">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Ghost className="w-16 h-16 text-ghost-glow" />
        </motion.div>
        <h1 className="text-6xl font-bold haunted-text">GhostGPT</h1>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        >
          <Ghost className="w-16 h-16 text-ghost-glow" />
        </motion.div>
      </div>
      <p className="text-xl text-purple-300">Your Haunted AI Assistant 👻</p>
      <p className="text-sm text-gray-400 mt-2">Kiroween Hackathon - Frankenstein Category</p>
    </motion.div>
  )
}
