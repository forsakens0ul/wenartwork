'use client'

import { ThemeProvider } from '@/contexts/theme-context'
import PortfolioApp from '@/components/portfolio-app'

export default function Home() {
  return (
    <ThemeProvider>
      <PortfolioApp />
    </ThemeProvider>
  )
}
