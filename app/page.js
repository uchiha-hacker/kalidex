import Link from 'next/link'
import Navbar from '../components/Navbar'

export default function Home() {
  const features = [
    { icon: '🎓', title: 'Structured Learning Path', desc: '4 stages from absolute beginner to professional. Every concept explained in plain English.' },
    { icon: '🤖', title: 'AI Tutor', desc: 'Ask anything, anytime. Your personal hacking tutor available 24/7.' },
    { icon: '🏆', title: 'LinkedIn Badges', desc: 'Earn verified badges on stage completion. Share directly to LinkedIn.' },
    { icon: '📄', title: 'Certificates', desc: 'Download professional certificates for each stage you complete.' },
    { icon: '🔧', title: '100+ Tools Reference', desc: 'Complete Kali Linux tool directory with commands, flags and examples.' },
    { icon: '🏋️', title: 'Practice Labs', desc: 'Links to TryHackMe rooms matched to each stage so you practice legally.' },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <div style={{ padding: '64px 24px 48px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'var(--vi-bg)', border: '1px solid rgba(124,111,255,0.3)', color: 'var(--vi2)', fontSize: 11, fontWeight: 700, padding: '5px 13px', borderRadius: 20, marginBottom: 22, letterSpacing: '.8px', textTransform: 'uppercase' }}>
            <div style={{ width: 6, height: 6, background: 'var(--vi)', borderRadius: '50%', animation: 'pulse 2s infinite' }}></div>
            Free Ethical Hacking Platform
          </div>

          <h1 style={{ fontSize: 52, fontWeight: 800, color: 'var(--white)', lineHeight: 1.1, marginBottom: 14, letterSpacing: '-1.5px' }}>
            From zero to<br />
            <span style={{ color: 'var(--vi2)' }}>ethical hacker.</span>
          </h1>

          <p style={{ fontSize: 16, color: 'var(--slate2)', marginBottom: 36, fontWeight: 400 }}>
            Plug in. Learn. Hack (ethically).
          </p>

          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/learn" className="btn-primary">Start Learning Free</Link>
            <Link href="/roadmap" className="btn-outline">View Roadmap</Link>
          </div>

          {/* STATS */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 48, flexWrap: 'wrap' }}>
            {[['50+', 'Topics covered'], ['4', 'Learning stages'], ['5', 'Certificates'], ['0', 'Prior knowledge needed']].map(([num, label]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--white)' }}>{num}</div>
                <div style={{ fontSize: 12, color: 'var(--slate2)', marginTop: 2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURES */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, maxWidth: 900, margin: '0 auto 60px', padding: '0 24px' }}>
          {features.map(f => (
            <div key={f.title} className="card">
              <div style={{ fontSize: 22, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--bright)', marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 12, color: 'var(--slate2)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </main>
    </>
  )
}
