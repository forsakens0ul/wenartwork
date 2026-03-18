'use client'

import { useTheme } from '@/contexts/theme-context'
import { motion, AnimatePresence } from 'framer-motion'

interface ArtItem {
  id: string
  name: string
  category: 'anime' | 'printmaking' | 'original' | 'sketches'
  cover: string
  description: string
  link: string
}

interface LightboxProps {
  item: ArtItem | null
  onClose: () => void
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  const { currentTheme } = useTheme()

  if (!item) return null

  const modalClasses = `
    relative max-w-4xl w-full rounded-2xl overflow-hidden
    bg-[var(--theme-bg)]
    border-2 border-[var(--theme-primary)]
    shadow-2xl
  `

  return (
    <AnimatePresence>
      {item && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              className={modalClasses}
            >
              {/* Image */}
              <div className="relative w-full flex items-center justify-center bg-black/20">
                <img
                  src={item.cover || "/placeholder.svg?height=500&width=800&query=art%20detail"}
                  alt={item.name}
                  className="max-w-full max-h-[60vh] object-contain"
                />
              </div>

              {/* Info */}
              <div className="p-8">
                <h3 className="text-3xl font-bold text-[var(--theme-text)] mb-2 text-balance">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="text-[var(--theme-primary)] font-semibold mb-4">
                    {item.description}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <p className="text-[var(--theme-text)] text-sm opacity-75">
                    Category: {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-lg bg-[var(--theme-primary)] text-[var(--theme-bg)] font-semibold hover:opacity-90 transition-opacity"
                    >
                      View Original
                    </a>
                  )}
                </div>
              </div>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--theme-primary)] text-[var(--theme-bg)] flex items-center justify-center font-bold text-lg hover:opacity-90 transition-all"
                aria-label="Close"
              >
                X
              </motion.button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
