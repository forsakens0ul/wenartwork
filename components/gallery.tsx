'use client'

import { useState } from 'react'
import { useTheme } from '@/contexts/theme-context'
import { motion } from 'framer-motion'
import { LayoutGrid, Columns3 } from 'lucide-react'
import GalleryCard from './gallery-card'
import type { ArtItem } from '@/lib/art-data'

interface GalleryProps {
  items: ArtItem[]
  onSelectItem: (item: ArtItem) => void
}

export default function Gallery({ items, onSelectItem }: GalleryProps) {
  const { currentTheme, themeConfig } = useTheme()
  const [layout, setLayout] = useState<'masonry' | 'grid'>('masonry')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  return (
    <div className="px-6 py-10 pt-16 md:pt-12 md:px-12 lg:px-14 max-w-7xl mx-auto min-h-screen">
      {/* Editorial Header */}
      <motion.header
        key={`header-${currentTheme}`}
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 pb-8 border-b border-[var(--theme-border-color)] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] mb-4">
            <span>{themeConfig.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>{themeConfig.medium}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--theme-text)] mb-3 text-balance">
            {themeConfig.label}
          </h2>
          <p className="text-sm md:text-base text-[var(--theme-muted)] leading-relaxed text-pretty">
            {themeConfig.description}
          </p>
        </div>

        {/* Controls: Count + Layout Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-[var(--theme-muted)] tabular-nums">
            {items.length} {items.length === 1 ? 'Work' : 'Works'}
          </span>
          <div
            className="inline-flex items-center p-1 rounded-xl bg-[var(--theme-surface)] border border-[var(--theme-border-color)]"
            role="group"
            aria-label="Gallery layout"
          >
            <button
              onClick={() => setLayout('masonry')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                layout === 'masonry'
                  ? 'bg-[var(--theme-primary)] text-[var(--theme-on-primary)]'
                  : 'text-[var(--theme-muted)] hover:text-[var(--theme-text)]'
              }`}
              title="Masonry view"
              aria-label="Masonry view"
            >
              <Columns3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayout('grid')}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                layout === 'grid'
                  ? 'bg-[var(--theme-primary)] text-[var(--theme-on-primary)]'
                  : 'text-[var(--theme-muted)] hover:text-[var(--theme-text)]'
              }`}
              title="Uniform grid view"
              aria-label="Uniform grid view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Gallery Grid / Masonry */}
      {items.length > 0 ? (
        <motion.div
          key={`${currentTheme}-${layout}`}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={
            layout === 'masonry'
              ? 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
          }
        >
          {items.map((item, idx) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className={layout === 'masonry' ? 'break-inside-avoid' : ''}
            >
              <GalleryCard
                item={item}
                index={idx}
                layout={layout}
                onClick={() => onSelectItem(item)}
              />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24 rounded-2xl border border-dashed border-[var(--theme-border-color)] bg-[var(--theme-surface)]/50"
        >
          <p className="text-base font-medium text-[var(--theme-text)]">
            No artworks in this collection yet
          </p>
          <p className="text-xs text-[var(--theme-muted)] mt-1.5">
            Add items to your Notion database with category &ldquo;{currentTheme}&rdquo; to display them here.
          </p>
        </motion.div>
      )}
    </div>
  )
}
