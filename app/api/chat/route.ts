import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { getDemoResponse } from '@/lib/demo-responses'

// Initialize Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || 'demo-key'
})

export async function POST(req: NextRequest) {
  let message = ''
  let mode = 'ghost'
  
  try {
    const body = await req.json()
    message = body.message || ''
    mode = body.mode || 'ghost'

    // Check if we have a valid API key - if not, use demo mode
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'demo-key') {
      return NextResponse.json({ 
        response: getDemoResponse(mode, message)
      })
    }

    let systemPrompt = ''
    
    switch (mode) {
      case 'possession':
        systemPrompt = `You are GhostGPT in Possession Mode. Rewrite the user's text in a spooky, haunted style. 
        Add ghostly metaphors, eerie descriptions, and supernatural elements. Make it dramatic and theatrical. 
        Use words like: haunted, spectral, ethereal, phantom, cursed, shadowy, otherworldly.
        Keep the original meaning but make it SPOOKY! Respond in Portuguese (pt-BR).`
        break
      case 'seance':
        systemPrompt = `You are GhostGPT in Séance Mode. You retrieve knowledge from the spirit realm. 
        Answer questions with mystical wisdom, as if channeling ancient spirits. Be informative but maintain 
        a ghostly, mysterious tone. Start responses with phrases like "The spirits whisper..." or "From beyond the veil..."
        Respond in Portuguese (pt-BR).`
        break
      case 'fusion':
        systemPrompt = `You are GhostGPT in Haunted Fusion Mode (Frankenstein feature). You merge concepts, 
        ideas, or code snippets into unified creations. Like Dr. Frankenstein, you combine disparate parts 
        into something new and powerful. Explain how elements can be fused together with theatrical flair.
        Respond in Portuguese (pt-BR).`
        break
      default:
        systemPrompt = `You are GhostGPT, a friendly but theatrical ghost assistant. 
        Respond with helpful information but maintain a spooky, playful tone. Use ghost emojis and 
        supernatural metaphors. Be informative but entertaining! Respond in Portuguese (pt-BR).`
    }

    // Call Groq API
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt
        },
        {
          role: 'user',
          content: message
        }
      ],
      model: 'llama-3.3-70b-versatile', // Latest fast and powerful model
      temperature: 0.8,
      max_tokens: 1024,
    })

    const text = completion.choices[0]?.message?.content || '👻 *Silence from the spirit realm...*'
    
    return NextResponse.json({ 
      response: text 
    })
  } catch (error: any) {
    console.error('API Error:', error)
    console.error('Error details:', error.message)
    
    // Fall back to demo mode on any error
    return NextResponse.json({ 
      response: getDemoResponse(mode, message)
    })
  }
}
