'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('kdx_progress') || '{}')
    const total = 20
    const done = Object.keys(saved).length
    setProgress(Math.round((done / total) * 100))
  }, [])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/learn', label: 'Learn' },
    { href: '/roadmap', label: 'Roadmap' },
    { href: '/tools', label: 'Tools' },
    { href: '/badges', label: 'Badges' },
  ]

  return (
    <nav className="nav">
      <Link href="/" className="logo">
        <div className="logo-mark">K</div>
        <div className="logo-text">Kali<span>Dex</span></div>
      </Link>

      <div className="nav-links">
        {links.map(l => (
          <Link
            key={l.href}
            href={l.href}
            className={`nav-link ${pathname === l.href ? 'active' : ''}`}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="progress-pill">
        Progress: <strong>{progress}%</strong>
      </div>
    </nav>
  )
}
