'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import AITutor from '../../components/AITutor'
import { tools, categories, catColors } from '../../data/tools'

export default function ToolsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [view, setView] = useState('cards')
  const [arsenal, setArsenal] = useState([])
  const [selectedTool, setSelectedTool] = useState(null)
  const [aiAnswer, setAiAnswer] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)
  const [searchTimeout, setSearchTimeout] = useState(null)
  const [copied, setCopied] = useState(null)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('kdx_arsenal') || '[]')
    setArsenal(saved)
  }, [])

  const toggleArsenal = (name) => {
    const updated = arsenal.includes(name) ? arsenal.filter(n => n !== name) : [...arsenal, name]
    setArsenal(updated)
    localStorage.setItem('kdx_arsenal', JSON.stringify(updated))
  }

  const copyCmd = (cmd) => {
    navigator.clipboard.writeText(cmd)
    setCopied(cmd)
    setTimeout(() => setCopied(null), 1500)
  }

  const handleSearch = (val) => {
    setSearch(val)
    setAiAnswer(null)
    if (searchTimeout) clearTimeout(searchTimeout)
    if (val.length > 10 && !tools.find(t => t.name.toLowerCase() === val.toLowerCase())) {
      const t = setTimeout(() => doAISearch(val), 800)
      setSearchTimeout(t)
    }
  }

  const doAISearch = async (query) => {
    setAiLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: query }],
          systemPrompt: `You are a Kali Linux command reference. Respond ONLY with valid JSON, no markdown:
{"explanation":"one sentence","commands":[{"label":"short label","cmd":"actual command"},{"label":"short label","cmd":"actual command"}]}
Max 3 commands. Use 192.168.1.1 as placeholder IP.`
        })
      })
      const data = await res.json()
      const parsed = JSON.parse(data.text.replace(/```json|```/g, '').trim())
      setAiAnswer(parsed)
    } catch {
      setAiAnswer({ explanation: 'Could not get AI answer. Try the chat below.', commands: [] })
    }
    setAiLoading(false)
  }

  const filtered = tools.filter(t => {
    const matchCat = category === 'all' || category === 'arsenal' ? true : t.cat === category
    const inArsenal = category === 'arsenal' ? arsenal.includes(t.name) : true
    const q = search.toLowerCase()
    const matchSearch = !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.cmd.toLowerCase().includes(q)
    return matchCat && inArsenal && matchSearch
  })

  if (selectedTool) {
    const t = selectedTool
    return (
      <>
        <Navbar />
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 24px 80px' }}>
          <button onClick={() => setSelectedTool(null)} style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', color: 'var(--slate2)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font)', fontWeight: 600, marginBottom: 20 }}>
            ← Back to Tools
          </button>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--white)', letterSpacing: -1, marginBottom: 4 }}>{t.name}</h1>
              <p style={{ fontSize: 14, color: 'var(--slate2)', marginBottom: 8 }}>{t.desc}</p>
              <span className={`badge b-${catColors[t.cat] || 'recon'}`}>{t.cat}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button onClick={() => toggleArsenal(t.name)} style={{ background: 'var(--vi-bg)', color: arsenal.includes(t.name) ? 'var(--amber)' : 'var(--vi2)', border: '1px solid rgba(124,111,255,.25)', borderRadius: 8, padding: '8px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                {arsenal.includes(t.name) ? '★ In Arsenal' : '☆ Add to Arsenal'}
              </button>
            </div>
          </div>

          {/* Basic Command */}
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 11, padding: 18, marginBottom: 14 }}>
            <div className="sec-label">Basic Command</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg)', border: '1px solid var(--bdr2)', borderRadius: 7, padding: '10px 13px', fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--vi2)' }}>
              <span style={{ color: 'var(--slate3)' }}>$ </span>
              <span style={{ flex: 1 }}>{t.cmd}</span>
              <button onClick={() => copyCmd(t.cmd)} className={`copy-btn ${copied === t.cmd ? 'copied' : ''}`}>{copied === t.cmd ? '✓' : 'Copy'}</button>
            </div>
          </div>

          {/* Flags */}
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 11, padding: 18, marginBottom: 14 }}>
            <div className="sec-label">Flags & Options</div>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              {t.flags.map((f, i) => {
                const parts = f.split(' (')
                return (
                  <tr key={i}>
                    <td style={{ padding: '8px 10px', fontSize: 12, borderBottom: '1px solid var(--bdr)', fontFamily: 'var(--mono)', color: 'var(--vi2)', whiteSpace: 'nowrap', verticalAlign: 'top' }}>{parts[0]}</td>
                    <td style={{ padding: '8px 10px', fontSize: 12, borderBottom: '1px solid var(--bdr)', color: 'var(--slate)', verticalAlign: 'top' }}>{parts[1]?.replace(')', '') || ''}</td>
                  </tr>
                )
              })}
            </table>
          </div>

          {/* Examples */}
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 11, padding: 18, marginBottom: 14 }}>
            <div className="sec-label">Examples</div>
            {t.examples.map((ex, i) => (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, color: 'var(--slate2)', marginBottom: 5, fontFamily: 'var(--mono)' }}>{ex.label}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg)', border: '1px solid var(--bdr2)', borderRadius: 7, padding: '10px 13px', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--vi2)' }}>
                  <span style={{ color: 'var(--slate3)' }}>$ </span>
                  <span style={{ flex: 1 }}>{ex.cmd}</span>
                  <button onClick={() => copyCmd(ex.cmd)} className={`copy-btn ${copied === ex.cmd ? 'copied' : ''}`}>{copied === ex.cmd ? '✓' : 'Copy'}</button>
                </div>
              </div>
            ))}
          </div>

          {/* Combos */}
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 11, padding: 18, marginBottom: 14 }}>
            <div className="sec-label">Combine With</div>
            <div>
              {t.combos.map(c => (
                <button key={c} onClick={() => setSelectedTool(tools.find(x => x.name === c))} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--s2)', border: '1px solid var(--bdr2)', borderRadius: 6, padding: '6px 12px', fontSize: 12, color: 'var(--slate)', margin: 4, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all .15s' }}>
                  + {c}
                </button>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 11, padding: 18 }}>
            <div className="sec-label">Pro Tips</div>
            {t.tips.map((tip, i) => (
              <div key={i} className="tip-box"><strong>💡</strong> {tip}</div>
            ))}
          </div>
        </div>
        <AITutor context={`User is viewing the tool: ${t.name}. Give advanced usage tips.`} />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 20px 0' }}>
        <input
          type="text"
          value={search}
          onChange={e => handleSearch(e.target.value)}
          placeholder='Search tools or describe what you want... e.g. "scan all ports quietly"'
          style={{ width: '100%', background: 'var(--s2)', border: '1.5px solid var(--bdr2)', borderRadius: 12, padding: '14px 18px', fontSize: 14, color: 'var(--bright)', fontFamily: 'var(--mono)', outline: 'none', marginBottom: 8 }}
        />
        <p style={{ fontSize: 12, color: 'var(--slate3)', marginBottom: 16, fontFamily: 'var(--mono)' }}>
          Try: <span style={{ color: 'var(--vi2)' }}>"find subdomains"</span> · <span style={{ color: 'var(--vi2)' }}>"brute force login"</span> · <span style={{ color: 'var(--vi2)' }}>"crack wifi password"</span>
        </p>

        {/* AI Answer Box */}
        {(aiLoading || aiAnswer) && (
          <div style={{ background: 'var(--s1)', border: '1.5px solid rgba(124,111,255,.35)', borderRadius: 12, padding: '16px 18px', marginBottom: 20, animation: 'fadeUp .3s ease' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <div style={{ width: 7, height: 7, background: 'var(--vi)', borderRadius: '50%', animation: 'blink 2s infinite' }}></div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--vi2)', textTransform: 'uppercase', letterSpacing: '.6px', fontFamily: 'var(--mono)' }}>AI Quick Answer</div>
            </div>
            {aiLoading ? (
              <p style={{ fontSize: 13, color: 'var(--slate3)' }}>Thinking...</p>
            ) : (
              <>
                <p style={{ fontSize: 13, color: 'var(--slate)', marginBottom: 10, lineHeight: 1.7 }}>{aiAnswer.explanation}</p>
                {aiAnswer.commands?.map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg)', border: '1px solid var(--bdr2)', borderRadius: 7, padding: '9px 12px', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--vi2)', marginBottom: 6 }}>
                    <span style={{ color: 'var(--slate3)' }}>$</span>
                    <span style={{ flex: 1 }}>{c.cmd}</span>
                    <button onClick={() => copyCmd(c.cmd)} className={`copy-btn ${copied === c.cmd ? 'copied' : ''}`}>{copied === c.cmd ? '✓' : 'Copy'}</button>
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px 80px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 20 }}>
        {/* Sidebar */}
        <aside>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--slate3)', textTransform: 'uppercase', letterSpacing: '1.2px', marginBottom: 10 }}>Categories</div>
          {['all', 'arsenal', ...categories.filter(c => c !== 'all')].map(cat => (
            <button key={cat} onClick={() => setCategory(cat)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '7px 10px', borderRadius: 7, border: category === cat ? '1px solid rgba(124,111,255,.2)' : '1px solid transparent', background: category === cat ? 'var(--vi-bg)' : 'none', color: category === cat ? 'var(--vi)' : 'var(--slate2)', fontFamily: 'var(--font)', fontSize: 12, fontWeight: 600, cursor: 'pointer', marginBottom: 2, transition: 'all .15s', textAlign: 'left' }}>
              {cat === 'all' ? 'All Tools' : cat === 'arsenal' ? '⭐ My Arsenal' : cat}
              <span style={{ fontSize: 10, background: 'var(--s3)', color: 'var(--slate2)', padding: '1px 6px', borderRadius: 8, fontFamily: 'var(--mono)' }}>
                {cat === 'all' ? tools.length : cat === 'arsenal' ? arsenal.length : tools.filter(t => t.cat === cat).length}
              </span>
            </button>
          ))}
        </aside>

        {/* Main */}
        <main>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ fontSize: 12, color: 'var(--slate2)', fontFamily: 'var(--mono)' }}>Showing <strong style={{ color: 'var(--vi2)' }}>{filtered.length}</strong> tools</div>
            <div style={{ display: 'flex', gap: 4, background: 'var(--s2)', border: '1px solid var(--bdr)', borderRadius: 8, padding: 3 }}>
              {['cards', 'cheatsheet'].map(v => (
                <button key={v} onClick={() => setView(v)} style={{ padding: '6px 12px', borderRadius: 6, border: 'none', background: view === v ? 'var(--vi)' : 'none', color: view === v ? '#fff' : 'var(--slate2)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all .15s', textTransform: 'capitalize' }}>
                  {v === 'cheatsheet' ? 'Cheat Sheet' : 'Cards'}
                </button>
              ))}
            </div>
          </div>

          {view === 'cards' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
              {filtered.map(t => (
                <div key={t.name} className="card" onClick={() => setSelectedTool(t)} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--white)' }}>{t.name}</div>
                    <button onClick={e => { e.stopPropagation(); toggleArsenal(t.name) }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: arsenal.includes(t.name) ? 'var(--amber)' : 'var(--slate3)', padding: '0 2px' }}>
                      {arsenal.includes(t.name) ? '★' : '☆'}
                    </button>
                  </div>
                  <span className={`badge b-${catColors[t.cat] || 'recon'}`} style={{ marginBottom: 8 }}>{t.cat}</span>
                  <p style={{ fontSize: 12, color: 'var(--slate2)', lineHeight: 1.55, marginBottom: 8 }}>{t.desc}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--bg)', border: '1px solid var(--bdr)', borderRadius: 6, padding: '7px 10px', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--vi2)' }}>
                    <span style={{ color: 'var(--slate3)' }}>$ </span>{t.cmd}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--slate3)', fontFamily: 'var(--mono)' }}>click for details</span>
                    <button onClick={e => { e.stopPropagation(); setSelectedTool(t) }} style={{ fontSize: 11, color: 'var(--vi)', background: 'var(--vi-bg)', border: '1px solid rgba(124,111,255,.25)', borderRadius: 5, padding: '4px 9px', cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 600 }}>View →</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: '130px 120px 1fr auto', gap: 12, padding: '10px 14px', background: 'var(--s2)', borderRadius: '10px 10px 0 0', borderBottom: '1px solid var(--bdr)' }}>
                {['Tool', 'Category', 'Basic Command', ''].map(h => (
                  <div key={h} style={{ fontSize: 10, fontWeight: 700, color: 'var(--slate3)', textTransform: 'uppercase', letterSpacing: '.8px' }}>{h}</div>
                ))}
              </div>
              {filtered.map((t, i) => (
                <div key={t.name} onClick={() => setSelectedTool(t)} style={{ display: 'grid', gridTemplateColumns: '130px 120px 1fr auto', alignItems: 'center', gap: 12, padding: '10px 14px', borderBottom: '1px solid var(--bdr)', cursor: 'pointer', transition: 'background .15s', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,.01)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--s2)'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,.01)'}
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--white)' }}>{t.name}</div>
                  <span className={`badge b-${catColors[t.cat] || 'recon'}`}>{t.cat}</span>
                  <div style={{ fontSize: 11, color: 'var(--vi2)', fontFamily: 'var(--mono)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t.cmd}</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button onClick={e => { e.stopPropagation(); copyCmd(t.cmd) }} className={`copy-btn ${copied === t.cmd ? 'copied' : ''}`}>{copied === t.cmd ? '✓' : 'Copy'}</button>
                    <button onClick={e => { e.stopPropagation(); toggleArsenal(t.name) }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: arsenal.includes(t.name) ? 'var(--amber)' : 'var(--slate3)' }}>
                      {arsenal.includes(t.name) ? '★' : '☆'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      <AITutor context="User is browsing the Kali Linux tools directory. Give practical command usage advice." />
    </>
  )
}
