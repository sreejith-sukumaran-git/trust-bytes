import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Trust Bytes - IT Solutions & Cybersecurity Excellence',
  description: 'Leading provider of innovative IT solutions, cybersecurity, network security, and digital transformation services. Empowering businesses with cutting-edge technology.',
  keywords: 'IT solutions, cybersecurity, network security, digital transformation, cloud services, ERP solutions',
  authors: [{ name: 'Trust Bytes' }],
  openGraph: {
    title: 'Trust Bytes - IT Solutions & Cybersecurity Excellence',
    description: 'Empowering businesses with cutting-edge technology and digital transformation services.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
