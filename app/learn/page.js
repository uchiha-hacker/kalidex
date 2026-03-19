'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import AITutor from '../../components/AITutor'
import { curriculum } from '../../data/curriculum'

export default function LearnPage() {
  const [completed, setCompleted] = useState({})
  const [currentLesson, setCurrentLesson] = useState(curriculum[0].lessons[0])
  const [currentStage, setCurrentStage] = useState(0)
  const [openStages, setOpenStages] = useState({ 0: true })
  const [showQuiz, setShowQuiz] = useState(false)
  const [quizAnswer, setQuizAnswer] = useState(null)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('kdx_progress') || '{}')
    setCompleted(saved)
  }, [])

  const markDone = (lid) => {
    const updated = { ...completed, [lid]: true }
    setCompleted(updated)
    localStorage.setItem('kdx_progress', JSON.stringify(updated))
    setShowQuiz(false)
    setQuizAnswer(null)
  }

  const nextLesson = () => {
    const all = curriculum.flatMap(s => s.lessons)
    const idx = all.findIndex(l => l.id === currentLesson.id)
    if (idx < all.length - 1) {
      const next = all[idx + 1]
      const si = curriculum.findIndex(s => s.lessons.find(l => l.id === next.id))
      setCurrentLesson(next)
      setCurrentStage(si)
      setOpenStages(prev => ({ ...prev, [si]: true }))
      setShowQuiz(false)
      setQuizAnswer(null)
    }
  }

  const stageProgress = (si) => {
    const s = curriculum[si]
    const done = s.lessons.filter(l => completed[l.id]).length
    return Math.round((done / s.lessons.length) * 100)
  }

  const stageColors = ['#5dde8a', '#4ecdc4', '#7c6fff', '#ff6b7a']

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 24px 80px', display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>

        {/* SIDEBAR */}
        <aside>
          {curriculum.map((stage, si) => (
            <div key={stage.id} style={{ marginBottom: 8 }}>
              <div
                onClick={() => setOpenStages(prev => ({ ...prev, [si]: !prev[si] }))}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 13px', borderRadius: 9, cursor: 'pointer', background: si === currentStage ? 'var(--vi-bg)' : 'transparent', border: si === currentStage ? '1px solid rgba(124,111,255,0.25)' : '1px solid transparent', transition: 'all .15s' }}
              >
                <div style={{ width: 26, height: 26, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, background: `${stageColors[si]}22`, color: stageColors[si], flexShrink: 0 }}>{si + 1}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--bright)', flex: 1 }}>{stage.title}</div>
                <div style={{ fontSize: 11, color: 'var(--slate2)', fontFamily: 'var(--mono)' }}>{stageProgress(si)}%</div>
              </div>

              {openStages[si] && (
                <div style={{ paddingLeft: 36 }}>
                  {stage.lessons.map(l => (
                    <div
                      key={l.id}
                      onClick={() => { setCurrentLesson(l); setCurrentStage(si); setShowQuiz(false); setQuizAnswer(null) }}
                      style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderRadius: 7, cursor: 'pointer', fontSize: 13, color: completed[l.id] ? 'var(--green)' : currentLesson.id === l.id ? 'var(--vi2)' : 'var(--slate2)', background: currentLesson.id === l.id ? 'var(--vi-bg2)' : 'transparent', marginBottom: 2, transition: 'all .15s' }}
                    >
                      <div style={{ width: 16, height: 16, borderRadius: 4, border: `1.5px solid ${completed[l.id] ? 'var(--green)' : 'var(--bdr2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, flexShrink: 0, background: completed[l.id] ? 'var(--green)' : 'transparent', color: completed[l.id] ? '#000' : 'transparent' }}>
                        {completed[l.id] ? '✓' : ''}
                      </div>
                      {l.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </aside>

        {/* LESSON CONTENT */}
        <main>
          <div className="disclaimer">⚠️ Only use these skills on systems you own or have written permission to test. Unauthorized hacking is illegal.</div>

          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr)', borderRadius: 14, overflow: 'hidden' }}>
            {/* Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--bdr)', background: 'var(--s2)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--vi2)', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 6, fontFamily: 'var(--mono)' }}>
                {curriculum.find(s => s.lessons.find(l => l.id === currentLesson.id))?.title}
              </div>
              <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--white)', marginBottom: 8 }}>{currentLesson.title}</h1>
              <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--slate2)' }}>
                <span>⏱ {currentLesson.dur}</span>
                {completed[currentLesson.id] && <span style={{ color: 'var(--green)' }}>✓ Completed</span>}
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: 24, maxHeight: 520, overflowY: 'auto' }}>
              <p style={{ fontSize: 14, color: 'var(--bright)', lineHeight: 1.8, marginBottom: 20 }}>{currentLesson.intro}</p>

              {currentLesson.sections.map((sec, i) => (
                <div key={i} style={{ marginBottom: 24 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--bright)', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 3, height: 16, background: 'var(--vi)', borderRadius: 2 }}></div>
                    {sec.h}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--slate)', lineHeight: 1.75, marginBottom: sec.cmd ? 8 : 0 }}>{sec.p}</p>
                  {sec.cmd && (
                    <div className="cmd-block">
                      {sec.cmd.split('\n').map((line, j) => (
                        <div key={j} style={{ color: line.startsWith('$') || line.startsWith('>') ? 'var(--vi2)' : line.startsWith('#') ? 'var(--slate3)' : 'var(--slate)' }}>
                          {line}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {currentLesson.tip && (
                <div className="tip-box"><strong>💡 Tip:</strong> {currentLesson.tip}</div>
              )}
              {currentLesson.warn && (
                <div className="warn-box"><strong>⚠️ Warning:</strong> {currentLesson.warn}</div>
              )}

              {/* QUIZ */}
              {showQuiz && (
                <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--bdr)' }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--vi2)', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 12, fontFamily: 'var(--mono)' }}>Knowledge Check</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--bright)', marginBottom: 16, lineHeight: 1.5 }}>{currentLesson.quiz.q}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {currentLesson.quiz.opts.map((opt, i) => {
                      let bg = 'var(--s2)', border = 'var(--bdr2)', color = 'var(--slate)'
                      if (quizAnswer !== null) {
                        if (i === currentLesson.quiz.ans) { bg = 'rgba(93,222,138,.1)'; border = 'var(--green)'; color = 'var(--green)' }
                        else if (i === quizAnswer && i !== currentLesson.quiz.ans) { bg = 'rgba(255,107,122,.1)'; border = 'var(--red)'; color = 'var(--red)' }
                      }
                      return (
                        <button
                          key={i}
                          disabled={quizAnswer !== null}
                          onClick={() => {
                            setQuizAnswer(i)
                            if (i === currentLesson.quiz.ans) markDone(currentLesson.id)
                          }}
                          style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 8, padding: '11px 16px', fontSize: 13, color, cursor: quizAnswer !== null ? 'default' : 'pointer', textAlign: 'left', fontFamily: 'var(--font)', transition: 'all .15s' }}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {quizAnswer !== null && (
                    <div style={{ marginTop: 12, padding: '10px 14px', borderRadius: 8, background: quizAnswer === currentLesson.quiz.ans ? 'rgba(93,222,138,.1)' : 'rgba(255,107,122,.1)', color: quizAnswer === currentLesson.quiz.ans ? 'var(--green)' : 'var(--red)', fontSize: 13, fontWeight: 600, border: `1px solid ${quizAnswer === currentLesson.quiz.ans ? 'rgba(93,222,138,.3)' : 'rgba(255,107,122,.3)'}` }}>
                      {quizAnswer === currentLesson.quiz.ans ? '✓ Correct! Lesson marked as complete.' : '✗ Not quite. Re-read the lesson and try again!'}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '14px 24px', borderTop: '1px solid var(--bdr)', background: 'var(--s2)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {!completed[currentLesson.id] && (
                <button onClick={() => markDone(currentLesson.id)} style={{ background: 'var(--green)', color: '#000', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                  Mark Complete ✓
                </button>
              )}
              {completed[currentLesson.id] && (
                <span style={{ color: 'var(--green)', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center' }}>✓ Lesson Complete</span>
              )}
              <button onClick={() => setShowQuiz(!showQuiz)} style={{ background: 'none', color: 'var(--amber)', border: '1.5px solid rgba(255,179,71,.3)', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                Take Quiz ❓
              </button>
              <button onClick={nextLesson} style={{ background: 'var(--vi)', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>
                Next Lesson →
              </button>
            </div>
          </div>
        </main>
      </div>

      <AITutor context={`The user is currently on lesson: "${currentLesson.title}"`} />
    </>
  )
}
