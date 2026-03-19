import './globals.css'

export const metadata = {
  title: 'KaliDex — Plug in. Learn. Hack (ethically).',
  description: 'The complete Kali Linux learning platform. From absolute beginner to professional ethical hacker. 50+ lessons, 100+ tools, AI tutor, certificates and LinkedIn badges.',
  keywords: 'kali linux, ethical hacking, penetration testing, cybersecurity, learn hacking',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
