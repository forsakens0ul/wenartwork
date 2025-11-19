'use client'

import { useTheme } from '@/contexts/theme-context'
import { motion } from 'framer-motion'
import GalleryCard from './gallery-card'

interface ArtItem {
  id: string
  title: string
  date: string
  category: 'anime' | 'printmaking' | 'original' | 'sketches'
  image: string
  aspectRatio: string
}

interface GalleryProps {
  items: ArtItem[]
  onSelectItem: (item: ArtItem) => void
}

export default function Gallery({ items, onSelectItem }: GalleryProps) {
  const { currentTheme, themeConfig } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="p-8 md:p-12 bg-[var(--theme-bg)] text-[var(--theme-text)] min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-5xl md:text-6xl font-bold text-[var(--theme-text)] mb-2 text-balance">
          {themeConfig.label}
        </h2>
        <p className="text-xl text-[var(--theme-primary)] text-pretty">
          {themeConfig.description}
        </p>
      </motion.div>

      {/* Masonry Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            className="break-inside-avoid"
          >
            <GalleryCard
              item={item}
              onClick={() => onSelectItem(item)}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Empty State */}
      {items.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-xl text-[var(--theme-primary)]">
            No items in this category yet
          </p>
        </motion.div>
      )}
    </div>
  )
}
