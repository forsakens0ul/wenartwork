'use client'

import { useState } from 'react'
import { useTheme } from '@/contexts/theme-context'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ArtItem } from '@/lib/art-data'

interface GalleryCardProps {
  item: ArtItem
  index: number
  layout: 'masonry' | 'grid'
  onClick: () => void
}

export default function GalleryCard({
  item,
  index,
  layout,
  onClick,
}: GalleryCardProps) {
  const { currentTheme } = useTheme()
  const [loaded, setLoaded] = useState(false)

  const frameClasses: Record<string, string> = {
    anime:
      'rounded-2xl border border-[var(--theme-border-color)] bg-[var(--theme-surface)] shadow-sm hover:shadow-xl hover:border-[var(--theme-primary)]/50',
    printmaking:
      'rounded-none p-2.5 bg-[var(--theme-surface)] border border-[var(--theme-border-color)] shadow-sm hover:shadow-lg hover:border-[var(--theme-primary)]',
    original:
      'rounded-xl border border-[var(--theme-border-color)] bg-[var(--theme-surface)] shadow-md hover:shadow-2xl hover:border-[var(--theme-primary)]/70',
    sketches:
      'rounded-sm p-2 bg-[var(--theme-surface)] border border-dashed border-[var(--theme-border-color)] hover:border-solid hover:border-[var(--theme-primary)]',
  }

  const imageWrapperClasses: Record<string, string> = {
    anime: 'rounded-2xl',
    printmaking: 'rounded-none border border-black/10',
    original: 'rounded-xl',
    sketches: 'rounded-none',
  }

  return (
    <motion.article
      onClick={onClick}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className={`group relative overflow-hidden cursor-pointer transition-all duration-300 ${
        frameClasses[currentTheme] || frameClasses.anime
      }`}
    >
      <div
        className={`relative w-full overflow-hidden bg-black/5 ${
          imageWrapperClasses[currentTheme] || ''
        } ${layout === 'grid' ? 'aspect-[4/5]' : ''}`}
      >
        {!loaded && (
          <div
            className={`w-full ${
              layout === 'grid' ? 'h-full' : 'h-64'
            } animate-pulse bg-[var(--theme-text)]/10`}
          />
        )}
        <img
          src={item.cover || '/placeholder.jpg'}
          alt={item.name}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`w-full ${
            layout === 'grid' ? 'h-full object-cover' : 'h-auto object-cover'
          } transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Hover Scrim & Caption */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
          <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                NO. {String(index + 1).padStart(2, '0')}
              </span>
              <span className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-xs flex items-center justify-center text-white">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <h3 className="font-semibold text-base text-white leading-snug text-balance">
              {item.name}
            </h3>
            {item.description && (
              <p className="text-xs text-white/80 mt-1 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Subtle archival footer for printmaking & sketches */}
      {(currentTheme === 'printmaking' || currentTheme === 'sketches') && (
        <div className="pt-2.5 pb-0.5 px-1 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--theme-text)] truncate">
            {item.name}
          </span>
          <span className="text-[10px] tabular-nums text-[var(--theme-muted)] shrink-0">
            #{String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}
    </motion.article>
  )
}
