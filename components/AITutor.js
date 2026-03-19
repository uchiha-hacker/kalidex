'use client'
import { useState, useRef, useEffect } from 'react'

export default function AITutor({ context = '' }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I\'m your KaliDex AI Tutor. Ask me anything about ethical hacking, tools, or techniques. I\'ll explain everything from scratch!' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, { role: 'user', content: userMsg }].map(m => ({
            role: m.role === 'assistant' ? 'assistant' : 'user',
            content: m.content
          })),
          systemPrompt: `You are KaliDex AI, a friendly ethical hacking tutor. ${context}

Teaching style:
- Explain everything assuming ZERO prior knowledge
- Use simple analogies and real-world examples  
- Always use backticks for commands and technical terms
- Keep answers under 150 words unless more is needed
- Be encouraging and supportive
- Always remind about ethical/legal use when relevant
- Never assume the user knows jargon — define every technical term

Never assist with illegal hacking. Only encourage practice on TryHackMe, HackTheBox, and personal lab environments.`
        })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.text || 'Sorry, something went wrong. Try again!' }])
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error. Please try again.' }])
    }
    setLoading(false)
  }

  return (
    <>
      <button
        className="ai-fab"
        onClick={() => setOpen(!open)}
        title="Ask AI Tutor"
      >
        🤖
      </button>

      <div className={`ai-panel ${open ? 'show' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderBottom: '1px solid var(--bdr)', background: 'var(--s2)' }}>
          <div style={{ width: 7, height: 7, background: 'var(--vi)', borderRadius: '50%', animation: 'blink 2s infinite' }}></div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--bright)', flex: 1 }}>KaliDex AI Tutor</div>
          <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--slate2)', cursor: 'pointer', fontSize: 16 }}>✕</button>
        </div>

        <div style={{ padding: 12, height: 260, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, animation: 'fadeUp 0.25s ease' }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0, background: m.role === 'assistant' ? 'var(--vi-bg)' : 'rgba(78,205,196,.12)', color: m.role === 'assistant' ? 'var(--vi)' : 'var(--teal)' }}>
                {m.role === 'assistant' ? 'AI' : 'ME'}
              </div>
              <div style={{ fontSize: 12, color: 'var(--slate)', lineHeight: 1.65, background: m.role === 'assistant' ? 'var(--s2)' : 'rgba(78,205,196,.05)', padding: '8px 11px', borderRadius: 8, border: `1px solid ${m.role === 'assistant' ? 'var(--bdr)' : 'rgba(78,205,196,.2)'}` }}
                dangerouslySetInnerHTML={{ __html: m.content.replace(/`([^`]+)`/g, '<code style="background:var(--bg);color:var(--vi2);padding:1px 4px;border-radius:3px;font-family:var(--mono);font-size:11px">$1</code>') }}
              />
            </div>
          ))}
          {loading && (
            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--vi-bg)', color: 'var(--vi)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>AI</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '8px 11px', background: 'var(--s2)', borderRadius: 8, border: '1px solid var(--bdr)' }}>
                {[0, 0.2, 0.4].map((d, i) => (
                  <div key={i} style={{ width: 5, height: 5, background: 'var(--vi)', borderRadius: '50%', animation: `bounce 1.2s ${d}s infinite` }}></div>
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div style={{ display: 'flex', gap: 7, padding: '10px 12px', borderTop: '1px solid var(--bdr)', background: 'var(--s2)' }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask anything..."
            style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--bdr)', borderRadius: 6, padding: '8px 11px', fontSize: 12, color: 'var(--bright)', fontFamily: 'var(--mono)', outline: 'none' }}
          />
          <button
            onClick={send}
            disabled={loading}
            style={{ background: 'var(--vi)', color: '#fff', border: 'none', borderRadius: 6, padding: '8px 14px', fontSize: 12, fontWeight: 700, fontFamily: 'var(--font)', cursor: 'pointer', opacity: loading ? 0.4 : 1 }}
          >
            →
          </button>
        </div>
      </div>
    </>
  )
}
