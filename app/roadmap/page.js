'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import { curriculum } from '../../data/curriculum'

export default function RoadmapPage() {
  const [completed, setCompleted] = useState({})
  const [open, setOpen] = useState({})

  useEffect(() => {
    setCompleted(JSON.parse(localStorage.getItem('kdx_progress') || '{}'))
  }, [])

  const stageProgress = (si) => {
    const s = curriculum[si]
    const done = s.lessons.filter(l => completed[l.id]).length
    return { done, total: s.lessons.length, pct: Math.round((done / s.lessons.length) * 100) }
  }

  const stageColors = ['#5dde8a', '#4ecdc4', '#7c6fff', '#ff6b7a']
  const pfColors = ['var(--green)', 'var(--teal)', 'var(--vi)', 'var(--red)']

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px 80px' }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--white)', marginBottom: 6 }}>Your Learning Roadmap</h1>
        <p style={{ fontSize: 14, color: 'var(--slate2)', marginBottom: 32 }}>Complete all 4 stages to become a KaliDex Certified Ethical Hacker.</p>

        {/* Overall progress */}
        <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 12, padding: 20, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--bright)' }}>Overall Progress</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--vi2)', fontFamily: 'var(--mono)' }}>
              {Object.keys(completed).length}/{curriculum.reduce((a, s) => a + s.lessons.length, 0)} lessons
            </div>
          </div>
          <div style={{ height: 8, background: 'var(--s3)', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--vi)', borderRadius: 4, width: `${Math.round((Object.keys(completed).length / 20) * 100)}%`, transition: 'width .5s' }}></div>
          </div>
        </div>

        {curriculum.map((stage, si) => {
          const prog = stageProgress(si)
          return (
            <div key={stage.id} style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 14, marginBottom: 14, overflow: 'hidden' }}>
              <div onClick={() => setOpen(prev => ({ ...prev, [si]: !prev[si] }))} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px', cursor: 'pointer' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 800, background: `${stageColors[si]}22`, color: stageColors[si], flexShrink: 0 }}>{si + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--white)', marginBottom: 3 }}>{stage.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--slate2)' }}>{stage.lessons.length} lessons · {prog.done} completed</div>
                </div>
                <div style={{ width: 120 }}>
                  <div style={{ fontSize: 11, color: 'var(--slate2)', marginBottom: 4, fontFamily: 'var(--mono)', textAlign: 'right' }}>{prog.pct}%</div>
                  <div style={{ height: 6, background: 'var(--s3)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ height: '100%', background: pfColors[si], borderRadius: 3, width: `${prog.pct}%`, transition: 'width .5s' }}></div>
                  </div>
                </div>
                <div style={{ color: 'var(--slate2)', fontSize: 18 }}>{open[si] ? '▲' : '▼'}</div>
              </div>

              {open[si] && (
                <div style={{ padding: '0 20px 16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 8 }}>
                  {stage.lessons.map(l => (
                    <Link key={l.id} href="/learn" style={{ display: 'flex', alignItems: 'center', gap: 7, background: 'var(--s2)', border: `1px solid ${completed[l.id] ? 'rgba(93,222,138,.3)' : 'var(--bdr)'}`, borderRadius: 7, padding: '8px 12px', fontSize: 12, color: completed[l.id] ? 'var(--green)' : 'var(--slate2)', textDecoration: 'none', transition: 'all .15s' }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: completed[l.id] ? 'var(--green)' : 'var(--bdr2)', flexShrink: 0 }}></div>
                      {l.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )
        })}

        <div style={{ background: 'var(--s1)', border: '1px solid rgba(255,179,71,.3)', borderRadius: 14, padding: 24, textAlign: 'center', marginTop: 24 }}>
          <div style={{ fontSize: 28, marginBottom: 8 }}>🏆</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--white)', marginBottom: 6 }}>KaliDex Certified Ethical Hacker</div>
          <div style={{ fontSize: 13, color: 'var(--slate2)', marginBottom: 16 }}>Complete all 4 stages to earn your final certification</div>
          <Link href="/badges" className="btn-primary" style={{ fontSize: 13 }}>View Badges & Certificates</Link>
        </div>
      </div>
    </>
  )
}
