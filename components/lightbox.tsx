'use client'

import { useEffect } from 'react'
import { useTheme } from '@/contexts/theme-context'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import type { ArtItem } from '@/lib/art-data'

interface LightboxProps {
  item: ArtItem | null
  items: ArtItem[]
  onSelect: (item: ArtItem) => void
  onClose: () => void
}

export default function Lightbox({
  item,
  items,
  onSelect,
  onClose,
}: LightboxProps) {
  const { allConfigs } = useTheme()

  const currentIndex = item ? items.findIndex((x) => x.id === item.id) : -1
  const hasPrev = currentIndex > 0
  const hasNext = currentIndex >= 0 && currentIndex < items.length - 1

  const goPrev = () => {
    if (hasPrev) onSelect(items[currentIndex - 1])
  }

  const goNext = () => {
    if (hasNext) onSelect(items[currentIndex + 1])
  }

  useEffect(() => {
    if (!item) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onSelect(items[currentIndex - 1])
      if (e.key === 'ArrowRight' && hasNext) onSelect(items[currentIndex + 1])
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, currentIndex, hasPrev, hasNext, items, onSelect, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
        >
          {/* Prev Button */}
          {hasPrev && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                goPrev()
              }}
              className="hidden md:flex fixed left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous artwork"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Button */}
          {hasNext && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                goNext()
              }}
              className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm items-center justify-center transition-colors cursor-pointer"
              aria-label="Next artwork"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Modal Content */}
          <motion.div
            key={item.id}
            initial={{ scale: 0.94, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[var(--theme-surface)] border border-[var(--theme-border-color)] shadow-2xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/75 text-white backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Artwork Stage */}
            <div className="relative w-full bg-neutral-950/90 flex items-center justify-center p-4 md:p-6">
              <img
                src={item.cover || '/placeholder.jpg'}
                alt={item.name}
                className="max-w-full max-h-[62vh] object-contain rounded-lg shadow-lg"
              />
            </div>

            {/* Metadata Bar */}
            <div className="p-6 md:px-8 md:py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[var(--theme-border-color)]">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--theme-primary)]/15 text-[var(--theme-primary)]">
                    {allConfigs[item.category]?.shortLabel || item.category}
                  </span>
                  <span className="text-xs tabular-nums text-[var(--theme-muted)]">
                    {currentIndex + 1} / {items.length}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--theme-text)] text-balance">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="text-sm text-[var(--theme-muted)] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--theme-primary)] text-[var(--theme-on-primary)] text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <span>View Original</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
