export async function POST(request) {
  try {
    const { messages, systemPrompt } = await request.json()

    const apiKey = process.env.ANTHROPIC_API_KEY || process.env.GROQ_API_KEY
    const isGroq = !process.env.ANTHROPIC_API_KEY && !!process.env.GROQ_API_KEY

    if (!apiKey) {
      return Response.json({ error: 'API key not configured. Add GROQ_API_KEY to .env.local' }, { status: 500 })
    }

    let response

    if (isGroq) {
      // Groq API (free)
      response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama3-8b-8192',
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages
          ],
          max_tokens: 800,
          temperature: 0.7
        })
      })

      const data = await response.json()
      const text = data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.'
      return Response.json({ text })

    } else {
      // Anthropic API (paid)
      response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 800,
          system: systemPrompt,
          messages
        })
      })

      const data = await response.json()
      const text = data.content?.[0]?.text || 'Sorry, I could not generate a response.'
      return Response.json({ text })
    }

  } catch (error) {
    console.error('AI API error:', error)
    return Response.json({ error: 'Failed to get AI response' }, { status: 500 })
  }
}
