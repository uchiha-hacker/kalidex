export async function POST(request) {
  try {
    const { messages, systemPrompt } = await request.json()

    const anthropicKey = process.env.ANTHROPIC_API_KEY
    const groqKey = process.env.GROQ_API_KEY

    if (!anthropicKey && !groqKey) {
      return Response.json({ text: 'API key not configured. Please add ANTHROPIC_API_KEY in Vercel environment variables.' })
    }

    if (anthropicKey) {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': anthropicKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 800,
          system: systemPrompt,
          messages: messages
        })
      })

      if (!response.ok) {
        const err = await response.json()
        console.error('Anthropic error:', err)
        return Response.json({ text: 'AI service error. Please try again.' })
      }

      const data = await response.json()
      const text = data.content?.[0]?.text || 'Sorry, I could not generate a response.'
      return Response.json({ text })
    }

    if (groqKey) {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${groqKey}`
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [{ role: 'system', content: systemPrompt }, ...messages],
          max_tokens: 800,
          temperature: 0.7
        })
      })

      const data = await response.json()
      const text = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.'
      return Response.json({ text })
    }

  } catch (error) {
    console.error('AI API error:', error)
    return Response.json({ text: 'Connection error. Please try again.' })
  }
}
