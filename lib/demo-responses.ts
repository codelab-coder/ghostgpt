/**
 * 👻 Demo Responses - Smart fallback when API fails
 */

export function getDemoResponse(mode: string, message: string): string {
  const lowerMessage = message.toLowerCase()
  
  // Smart responses based on keywords
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return "👻 *A spectral figure materializes...* Greetings, mortal! I am GhostGPT, your haunted AI companion. Though my connection to the spirit realm is currently limited, I can still assist you with spooky flair! Try asking me questions or switching modes above! 🌙"
  }
  
  if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
    return `👻 **Welcome to GhostGPT!** I have three haunted modes:

🎭 **Ghost Mode** (current): Chat with a friendly ghost
💀 **Possession Mode**: Transform text into spooky versions  
🧟 **Haunted Fusion**: Merge files like Dr. Frankenstein

*Note: Full AI features require a valid Google Gemini API key. Get one free at https://makersuite.google.com/app/apikey*`
  }

  switch (mode) {
    case 'possession':
      const words = message.split(' ')
      const possessed = words.map(word => {
        if (word.length > 5) return `${word}... *${word}*... ${word.toUpperCase()}`
        return word
      }).join(' ')
      return `👻 **POSSESSÃO COMPLETA!**

Original: "${message}"

Possuído: "${possessed}"

*O texto se contorce com energia sobrenatural!* ⚡`

    case 'seance':
      return `🔮 **Os espíritos sussurram...**

Sua pergunta: "${message}"

*Do além do véu, a sabedoria antiga flui:* A resposta que você procura está dentro do plano etéreo. Os espíritos sentem sua curiosidade sobre "${message.split(' ')[0]}"... 

📿 *Velas tremulam misteriosamente...*`

    case 'fusion':
      return `⚡ **LABORATÓRIO DE FRANKENSTEIN ATIVADO!**

Notas do Dr. Frankenstein sobre "${message}":

\`\`\`
<<PONTO_DE_SUTURA_1>>
Analisando componentes...
<<PONTO_DE_SUTURA_2>>
Preparando câmara de fusão...
<<PONTO_DE_SUTURA_3>>
ESTÁ VIVO! (quase...)
\`\`\`

🧟 *A criatura se agita!*`

    default:
      return `👻 *Sussurros fantasmagóricos ecoam...* 

Você disse: "${message}"

Eu ouço você do reino espiritual! Posso conversar com estilo teatral! 

Tente perguntar:
- "O que você pode fazer?"
- "Me fale sobre GhostGPT"
- Mude para modo Possessão ou Fusão!

🌙 *O véu entre os mundos se adelgaça...*`
  }
}

export function isDemoMode(): boolean {
  return !process.env.GOOGLE_API_KEY || process.env.GOOGLE_API_KEY === 'demo-key'
}
