'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { ArtCategory } from '@/lib/art-data'

export type ThemeName = ArtCategory

export interface ThemeConfig {
  name: ThemeName
  label: string
  shortLabel: string
  tagline: string
  description: string
  medium: string
}

const THEME_CONFIGS: Record<ThemeName, ThemeConfig> = {
  anime: {
    name: 'anime',
    label: 'Fanart & Illustration',
    shortLabel: 'Fanart',
    tagline: 'SERIES 01 · DIGITAL',
    description:
      'Vibrant character studies, luminous cel-shading, and expressive storytelling.',
    medium: 'Digital Painting',
  },
  printmaking: {
    name: 'printmaking',
    label: 'Printmaking',
    shortLabel: 'Printmaking',
    tagline: 'SERIES 02 · ARCHIVAL',
    description:
      'Woodblock relief, layered ink impressions, and tactile paper craft.',
    medium: 'Woodblock & Relief',
  },
  original: {
    name: 'original',
    label: 'Original IP',
    shortLabel: 'Original IP',
    tagline: 'SERIES 03 · WORLDBUILDING',
    description:
      'Atmospheric keyframes, mythic creatures, and original universe concepts.',
    medium: 'Concept & Narrative',
  },
  sketches: {
    name: 'sketches',
    label: 'Sketches & Studies',
    shortLabel: 'Sketch',
    tagline: 'SERIES 04 · OBSERVATION',
    description:
      'Raw graphite linework, anatomical gestures, and rapid urban croquis.',
    medium: 'Graphite & Charcoal',
  },
}

interface ThemeContextType {
  currentTheme: ThemeName
  themeConfig: ThemeConfig
  allConfigs: Record<ThemeName, ThemeConfig>
  setTheme: (theme: ThemeName) => void
  themes: ThemeName[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('anime')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme)
  }, [currentTheme])

  const handleSetTheme = (theme: ThemeName) => {
    setCurrentTheme(theme)
    document.documentElement.setAttribute('data-theme', theme)
  }

  const value: ThemeContextType = {
    currentTheme,
    themeConfig: THEME_CONFIGS[currentTheme],
    allConfigs: THEME_CONFIGS,
    setTheme: handleSetTheme,
    themes: Object.keys(THEME_CONFIGS) as ThemeName[],
  }

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
