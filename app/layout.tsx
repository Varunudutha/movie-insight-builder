import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Movie Insight Builder',
  description: 'AI-generated movie sentiment analysis, cast, reviews, and detailed metadata.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-900 bg-gradient-to-br from-[#0b101a] via-[#0f172a] to-[#1e1a3b] text-slate-100 min-h-screen bg-fixed selection:bg-blue-500/30 overflow-x-hidden`}>
        {/* Subtle background effects */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[120px]" />
        </div>

        {children}
      </body>
    </html>
  )
}
