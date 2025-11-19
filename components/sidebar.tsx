'use client'

import { useState } from 'react'
import { useTheme } from '@/contexts/theme-context'
import { motion, AnimatePresence } from 'framer-motion'

export default function Sidebar() {
  const { currentTheme, themes, themeConfig, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  const getThemeLabel = (theme: string) => {
    const labels: Record<string, string> = {
      anime: 'Fanart',
      printmaking: 'Printmaking',
      original: 'Original IP',
      sketches: 'Sketch',
    }
    return labels[theme]
  }

  const sidebarContent = (
    <>
      {/* Profile Section */}
      <div className="mb-12 text-center">
        <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[var(--theme-primary)] bg-gray-200">
          <img
            src="/tiger-avatar.png"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-2xl font-bold text-[var(--theme-text)]">Dnivi当</h1>
        <p className="text-sm text-[var(--theme-primary)] mt-2">Creative Portfolio</p>
      </div>

      {/* Navigation */}
      <nav className="space-y-3 mb-8">
        {themes.map((theme) => (
          <motion.button
            key={theme}
            onClick={() => {
              setTheme(theme)
              setMobileOpen(false)
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`
              w-full text-left px-4 py-3 rounded-lg transition-all font-medium
              ${
                currentTheme === theme
                  ? 'bg-[var(--theme-primary)] text-[var(--theme-bg)] shadow-lg'
                  : 'text-[var(--theme-text)] hover:bg-[var(--theme-accent)]/20'
              }
            `}
          >
            {getThemeLabel(theme)}
          </motion.button>
        ))}
      </nav>

      <div className="mb-8">
        <h2 className="text-sm font-bold text-[var(--theme-primary)] uppercase tracking-wide mb-3">About</h2>
        <p className="text-xs text-[var(--theme-text)] leading-relaxed text-justify">
          An undergraduate student from China, studying at Xi'an Academy of Fine Arts. Explore the world of creativity through different artistic styles and mediums.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-sm font-bold text-[var(--theme-primary)] uppercase tracking-wide mb-3">Connect</h2>
        <div className="flex gap-4">
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--theme-primary)] hover:text-[var(--theme-accent)] transition-colors"
          >
            TikTok
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--theme-primary)] hover:text-[var(--theme-accent)] transition-colors"
          >
            Instagram
          </a>
          <a
            href="https://xiaohongshu.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--theme-primary)] hover:text-[var(--theme-accent)] transition-colors"
          >
            小红书
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[var(--theme-primary)] hover:text-[var(--theme-accent)] transition-colors"
          >
            X
          </a>
        </div>
      </div>

      <div className="border-t-2 border-[var(--theme-primary)] pt-4 text-center text-xs text-[var(--theme-text)] mt-auto">
        <p className="font-medium">© 2025 Art Portfolio.</p>
        <p className="text-[10px] mt-1">All rights reserved.</p>
      </div>
    </>
  )

  return (
    <>
      <aside className="hidden md:flex w-64 p-8 flex-col h-screen overflow-y-auto bg-[var(--theme-bg)] border-r-4 border-[var(--theme-primary)] transition-all duration-600">
        {sidebarContent}
      </aside>

      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[var(--theme-primary)] text-[var(--theme-bg)] font-bold text-xl hover:opacity-90 transition-opacity"
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 bg-black/40 z-40"
            />
            
            {/* Drawer sidebar */}
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="md:hidden fixed left-0 top-0 h-screen w-64 z-40 p-8 flex flex-col overflow-y-auto bg-[var(--theme-bg)] border-r-4 border-[var(--theme-primary)]"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
