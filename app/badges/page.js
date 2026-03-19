'use client'
import { useState, useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { curriculum, badges } from '../../data/curriculum'

export default function BadgesPage() {
  const [completed, setCompleted] = useState({})
  const [certModal, setCertModal] = useState(null)
  const [certName, setCertName] = useState('')

  useEffect(() => {
    setCompleted(JSON.parse(localStorage.getItem('kdx_progress') || '{}'))
  }, [])

  const isStageComplete = (si) => {
    if (si === 'all') return curriculum.every((_, i) => isStageComplete(i))
    return curriculum[si]?.lessons.every(l => completed[l.id])
  }

  const shareLinkedIn = (badge) => {
    const url = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=KaliDex+${encodeURIComponent(badge.title)}&organizationName=KaliDex&issueYear=${new Date().getFullYear()}&issueMonth=${new Date().getMonth() + 1}`
    window.open(url, '_blank')
  }

  const certId = (bi) => `KDX-S${bi + 1}-${Math.random().toString(36).substr(2, 8).toUpperCase()}`

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '32px 24px 80px' }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--white)', marginBottom: 6 }}>Badges & Certificates</h1>
        <p style={{ fontSize: 14, color: 'var(--slate2)', marginBottom: 32 }}>Complete each stage to earn a shareable LinkedIn badge and downloadable certificate.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {badges.map((badge, bi) => {
            const earned = isStageComplete(badge.stageIndex)
            return (
              <div key={badge.id} style={{ background: 'var(--s1)', border: `1px solid ${earned ? 'rgba(124,111,255,.4)' : 'var(--bdr)'}`, borderRadius: 14, padding: 24, textAlign: 'center', opacity: earned ? 1 : 0.5, transition: 'all .2s' }}>
                {/* Badge Icon */}
                <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto 14px' }}>
                  <svg viewBox="0 0 80 86" width="80" height="80">
                    <polygon points="40,5 75,24 75,62 40,81 5,62 5,24" fill={earned ? badge.color : '#252850'} />
                    <text x="40" y="50" textAnchor="middle" fontSize="28" fill={earned ? '#000' : '#6b7299'}>{badge.icon}</text>
                  </svg>
                  {earned && (
                    <div style={{ position: 'absolute', top: -4, right: -4, width: 20, height: 20, background: 'var(--green)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#000', fontWeight: 700, border: '2px solid var(--bg)' }}>✓</div>
                  )}
                </div>

                <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--white)', marginBottom: 6 }}>{badge.title}</div>
                <div style={{ fontSize: 12, color: 'var(--slate2)', marginBottom: 16, lineHeight: 1.5 }}>{badge.sub}</div>

                {earned ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button onClick={() => setCertModal(bi)} style={{ background: 'var(--vi)', color: '#fff', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)', width: '100%' }}>
                      Download Certificate 📄
                    </button>
                    <button onClick={() => shareLinkedIn(badge)} style={{ background: 'rgba(10,102,194,.2)', color: '#5aacff', border: '1px solid rgba(10,102,194,.4)', borderRadius: 8, padding: '9px 18px', fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)', width: '100%' }}>
                      Share on LinkedIn 💼
                    </button>
                  </div>
                ) : (
                  <button disabled style={{ background: 'var(--s3)', color: 'var(--slate2)', border: 'none', borderRadius: 8, padding: '9px 18px', fontSize: 12, fontWeight: 700, cursor: 'not-allowed', fontFamily: 'var(--font)', width: '100%' }}>
                    Complete stage to unlock
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* CERT MODAL */}
      {certModal !== null && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,.8)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--s1)', border: '1px solid var(--bdr2)', borderRadius: 16, padding: 32, maxWidth: 500, width: '90%', textAlign: 'center' }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: 'var(--white)', marginBottom: 8 }}>🏆 Claim Your Certificate</h2>
            <p style={{ fontSize: 13, color: 'var(--slate2)', marginBottom: 20 }}>Enter your name as you want it to appear.</p>
            <input
              type="text"
              value={certName}
              onChange={e => setCertName(e.target.value)}
              placeholder="Your Full Name"
              style={{ width: '100%', background: 'var(--s2)', border: '1.5px solid var(--bdr2)', borderRadius: 8, padding: '11px 14px', fontSize: 14, color: 'var(--bright)', fontFamily: 'var(--font)', outline: 'none', marginBottom: 14, textAlign: 'center' }}
            />

            {/* Preview */}
            <div style={{ background: 'var(--bg)', border: '2px solid var(--vi)', borderRadius: 12, padding: 24, marginBottom: 16 }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--white)', marginBottom: 4 }}>Kali<span style={{ color: 'var(--vi2)' }}>Dex</span></div>
              <div style={{ fontSize: 12, color: 'var(--slate2)', marginBottom: 14, fontFamily: 'var(--mono)' }}>This certifies that</div>
              <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--vi2)', marginBottom: 10, minHeight: 34 }}>{certName || 'Your Name'}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--white)', marginBottom: 8 }}>has completed: {badges[certModal]?.title}</div>
              <div style={{ fontSize: 11, color: 'var(--slate2)', marginBottom: 6, fontFamily: 'var(--mono)' }}>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <div style={{ fontSize: 10, color: 'var(--slate3)', fontFamily: 'var(--mono)' }}>ID: {certId(certModal)}</div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => { alert(`In the live version this downloads a PDF certificate for ${certName}. Deploy the site on Vercel to enable PDF generation!`) }} style={{ flex: 1, background: 'var(--vi)', color: '#fff', border: 'none', borderRadius: 8, padding: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>Download PDF</button>
              <button onClick={() => setCertModal(null)} style={{ flex: 1, background: 'var(--s3)', color: 'var(--slate)', border: 'none', borderRadius: 8, padding: 10, fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)' }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
