'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Loader2, Paperclip, X } from 'lucide-react'
import type { GhostMode } from '@/app/page'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatInterfaceProps {
  mode: GhostMode
}

export default function ChatInterface({ mode }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [attachedFiles, setAttachedFiles] = useState<File[]>([])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setAttachedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSend = async () => {
    if (!input.trim() && attachedFiles.length === 0) return

    let messageContent = input
    if (attachedFiles.length > 0) {
      messageContent += `\n\n📎 Arquivos anexados: ${attachedFiles.map(f => f.name).join(', ')}`
    }

    const userMessage: Message = { role: 'user', content: messageContent }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setAttachedFiles([])
    setLoading(true)

    try {
      // If files are attached, read their content
      let filesContent = ''
      if (attachedFiles.length > 0) {
        for (const file of attachedFiles) {
          const text = await file.text()
          filesContent += `\n\n--- Arquivo: ${file.name} ---\n${text}\n`
        }
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: input + filesContent, 
          mode 
        }),
      })

      const data = await response.json()
      const assistantMessage: Message = { role: 'assistant', content: data.response }
      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '👻 The spirits are restless... Please try again.' 
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="spooky-border bg-purple-900/10 rounded-lg p-6 min-h-[400px] mb-4">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`mb-4 p-4 rounded-lg ${
                msg.role === 'user' 
                  ? 'bg-purple-800/30 ml-12' 
                  : 'bg-green-900/20 mr-12 ghost-glow'
              }`}
            >
              <p className="text-sm font-bold mb-1">
                {msg.role === 'user' ? '🧑 You' : '👻 GhostGPT'}
              </p>
              <p>{msg.content}</p>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-purple-400"
          >
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Summoning spirits...</span>
          </motion.div>
        )}
      </div>

      {/* Attached files display */}
      {attachedFiles.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {attachedFiles.map((file, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-800/40 text-sm"
            >
              <Paperclip className="w-4 h-4" />
              <span>{file.name}</span>
              <button
                onClick={() => removeFile(idx)}
                className="hover:text-red-400"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder={mode === 'fusion' ? 'Descreva como mesclar os arquivos...' : `Enter text for ${mode} mode...`}
          className="flex-1 p-4 rounded-lg spooky-border bg-purple-900/20 text-white placeholder-gray-500 focus:outline-none focus:ghost-glow"
        />
        
        {/* File attach button - only show in fusion mode */}
        {mode === 'fusion' && (
          <label className="cursor-pointer">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-4 rounded-lg bg-green-700 hover:bg-green-600 ghost-glow flex items-center justify-center"
            >
              <Paperclip className="w-5 h-5" />
            </motion.div>
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              className="hidden"
              accept=".txt,.md,.js,.ts,.tsx,.jsx,.json,.css,.html"
            />
          </label>
        )}
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={loading}
          className="px-6 py-4 rounded-lg bg-purple-700 hover:bg-purple-600 disabled:opacity-50 ghost-glow"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}
