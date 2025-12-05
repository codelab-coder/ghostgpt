'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, File, X } from 'lucide-react'

interface FileUploadProps {
  onFileUpload: (content: string, filename: string) => void
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<string | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      setUploadedFile(file.name)
      onFileUpload(content, file.name)
    }
    reader.readAsText(file)
  }

  return (
    <div className="mb-4">
      <motion.div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`p-8 rounded-lg spooky-border text-center cursor-pointer transition-all ${
          dragActive ? 'ghost-glow bg-purple-900/30' : 'bg-purple-900/10'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          onChange={handleChange}
          accept=".txt,.md,.json,.js,.ts,.tsx,.jsx"
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="w-12 h-12 mx-auto mb-4 text-purple-400" />
          <p className="text-lg mb-2">Drop a file to summon its spirit</p>
          <p className="text-sm text-gray-400">or click to browse</p>
        </label>
      </motion.div>

      {uploadedFile && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 rounded-lg bg-green-900/20 spooky-border flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <File className="w-5 h-5 text-green-400" />
            <span>{uploadedFile}</span>
          </div>
          <button
            onClick={() => setUploadedFile(null)}
            className="text-red-400 hover:text-red-300"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </div>
  )
}
