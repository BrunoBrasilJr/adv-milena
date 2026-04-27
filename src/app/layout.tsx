import type { Metadata } from 'next'
import '@/styles/globals.css'
import Navbar from '@/components/layout/Navbar'

export const metadata: Metadata = {
  title: 'Milena Mecho Advocacia | Defensora da sua justiça',
  description: 'Advocacia especializada em Direito Criminal, Civil, Família, Empresarial e Imobiliário. Atendimento humanizado, ético e eficaz em Sorocaba e região.',
  keywords: 'advocacia, advogada, Milena Mecho, direito criminal, direito civil, direito de família, Sorocaba',
  openGraph: {
    title: 'Milena Mecho Advocacia',
    description: 'Defensora da sua justiça. Atendimento humanizado e especializado.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}