'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type ThemeName = 'anime' | 'printmaking' | 'original' | 'sketches'

interface ThemeConfig {
  name: ThemeName
  label: string
  description: string
  borderRadius: string
  font: string
}

const THEME_CONFIGS: Record<ThemeName, ThemeConfig> = {
  anime: {
    name: 'anime',
    label: 'Anime Fan Art',
    description: 'Fresh, Cute, Pop',
    borderRadius: 'rounded-3xl',
    font: 'sans-serif',
  },
  printmaking: {
    name: 'printmaking',
    label: 'Printmaking',
    description: 'Traditional, Craftsmanship',
    borderRadius: 'rounded-none',
    font: 'serif',
  },
  original: {
    name: 'original',
    label: 'Original IP',
    description: 'Fantasy, Dreamy',
    borderRadius: 'rounded-lg',
    font: 'sans-serif',
  },
  sketches: {
    name: 'sketches',
    label: 'Sketches',
    description: 'Raw, Minimalist',
    borderRadius: 'rounded-none',
    font: 'monospace',
  },
}

interface ThemeContextType {
  currentTheme: ThemeName
  themeConfig: ThemeConfig
  setTheme: (theme: ThemeName) => void
  themes: ThemeName[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('anime')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Apply theme on mount
    document.documentElement.setAttribute('data-theme', currentTheme)
  }, [currentTheme])

  const handleSetTheme = (theme: ThemeName) => {
    setCurrentTheme(theme)
    document.documentElement.setAttribute('data-theme', theme)
  }

  const value: ThemeContextType = {
    currentTheme,
    themeConfig: THEME_CONFIGS[currentTheme],
    setTheme: handleSetTheme,
    themes: Object.keys(THEME_CONFIGS) as ThemeName[],
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
