'use client'

import { useState } from 'react'
import { useTheme, ThemeName } from '@/contexts/theme-context'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, Sparkles, Layers, Compass, PenTool } from 'lucide-react'

interface SidebarProps {
  counts: Record<ThemeName, number>
}

const THEME_ICONS: Record<ThemeName, React.ReactNode> = {
  anime: <Sparkles className="w-4 h-4 shrink-0" />,
  printmaking: <Layers className="w-4 h-4 shrink-0" />,
  original: <Compass className="w-4 h-4 shrink-0" />,
  sketches: <PenTool className="w-4 h-4 shrink-0" />,
}

const SOCIAL_LINKS = [
  { label: '小红书', href: 'https://xiaohongshu.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
  { label: 'X', href: 'https://x.com' },
]

export default function Sidebar({ counts }: SidebarProps) {
  const { currentTheme, themes, allConfigs, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between gap-6">
      <div>
        {/* Artist Profile */}
        <div className="mb-8 flex items-center gap-3.5">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-[var(--theme-primary)] ring-offset-2 ring-offset-[var(--theme-surface)] shadow-sm">
              <img
                src="/tiger-avatar.png"
                alt="Dnivi当"
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[var(--theme-primary)] ring-2 ring-[var(--theme-surface)]"
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold tracking-tight text-[var(--theme-text)] truncate">
              Dnivi当
            </h1>
            <p className="text-xs font-medium text-[var(--theme-muted)] truncate">
              Visual Artist · XAFA
            </p>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="mb-8">
          <p className="px-3 mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--theme-muted)]">
            Collections
          </p>
          <nav className="space-y-1.5" aria-label="Art categories">
            {themes.map((theme) => {
              const isActive = currentTheme === theme
              const count = counts[theme] ?? 0
              return (
                <button
                  key={theme}
                  onClick={() => {
                    setTheme(theme)
                    setMobileOpen(false)
                  }}
                  className={`
                    group relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                    ${
                      isActive
                        ? 'bg-[var(--theme-primary)] text-[var(--theme-on-primary)] shadow-sm'
                        : 'text-[var(--theme-text)] hover:bg-[var(--theme-primary)]/10'
                    }
                  `}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={
                        isActive
                          ? 'opacity-100'
                          : 'text-[var(--theme-muted)] group-hover:text-[var(--theme-primary)] transition-colors'
                      }
                    >
                      {THEME_ICONS[theme]}
                    </span>
                    <span>{allConfigs[theme].shortLabel}</span>
                  </span>
                  <span
                    className={`text-[11px] tabular-nums px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[var(--theme-on-primary)]/20 text-[var(--theme-on-primary)]'
                        : 'bg-[var(--theme-text)]/5 text-[var(--theme-muted)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Artist Statement */}
        <div className="mb-6 px-1">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--theme-muted)]">
            About
          </p>
          <p className="text-xs text-[var(--theme-muted)] leading-relaxed">
            Undergraduate artist at Xi&apos;an Academy of Fine Arts, exploring
            narrative illustration, woodblock printmaking, and observational
            drawing.
          </p>
        </div>
      </div>

      {/* Connect & Footer */}
      <div>
        <div className="mb-5 px-1">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--theme-muted)]">
            Connect
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-[var(--theme-text)] border border-[var(--theme-border-color)] hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--theme-border-color)] pt-4 px-1 flex items-center justify-between text-[11px] text-[var(--theme-muted)]">
          <span>© 2026 Dnivi当</span>
          <span>Portfolio</span>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 shrink-0 p-7 flex-col h-screen overflow-y-auto bg-[var(--theme-surface)] border-r border-[var(--theme-border-color)] transition-colors duration-500">
        {sidebarContent}
      </aside>

      {/* Mobile Header Trigger */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-[var(--theme-surface)] text-[var(--theme-text)] border border-[var(--theme-border-color)] shadow-md flex items-center justify-center hover:border-[var(--theme-primary)] transition-colors"
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
      >
        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/50 backdrop-blur-xs z-40"
            />
            <motion.aside
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="md:hidden fixed left-0 top-0 h-screen w-72 z-40 p-7 pt-16 flex flex-col overflow-y-auto bg-[var(--theme-surface)] border-r border-[var(--theme-border-color)] shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
