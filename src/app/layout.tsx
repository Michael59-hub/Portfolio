import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Michael Okoronkwo — Backend Engineer',
  description: 'Backend software engineer specializing in Node.js, TypeScript, and REST APIs — with a unique background in pharmaceutical science.',
  keywords: ['backend engineer', 'Node.js', 'TypeScript', 'Nigeria', 'pharmacy management', 'API development'],
  authors: [{ name: 'Michael Okoronkwo' }],
  openGraph: {
    title: 'Michael Okoronkwo — Backend Engineer',
    description: 'Backend engineer who speaks pharma. Building robust APIs and management systems.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer style={{
          borderTop: '1px solid var(--border)',
          padding: '2rem',
          textAlign: 'center',
          fontSize: '13px',
          color: 'var(--muted)',
        }}>
          Built by <span style={{ color: 'var(--em)', fontWeight: 500 }}>Michael Okoronkwo</span> — Lagos, Nigeria
        </footer>
      </body>
    </html>
  )
}
