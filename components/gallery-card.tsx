'use client'

import { useTheme } from '@/contexts/theme-context'
import { motion } from 'framer-motion'

interface ArtItem {
  id: string
  name: string
  category: 'anime' | 'printmaking' | 'original' | 'sketches'
  cover: string
  description: string
  link: string
  aspectRatio?: string
}

interface GalleryCardProps {
  item: ArtItem
  onClick: () => void
}

export default function GalleryCard({ item, onClick }: GalleryCardProps) {
  const { currentTheme } = useTheme()

  const getCardStyle = () => {
    const baseStyle = `
      relative overflow-hidden cursor-pointer
      transition-all duration-300
      gallery-card
    `

    const themeStyles: Record<string, string> = {
      anime: `
        ${baseStyle}
        rounded-3xl shadow-lg hover:shadow-2xl
        border-2 border-[var(--theme-primary)]
        bg-white/50 backdrop-blur-sm
      `,
      printmaking: `
        ${baseStyle}
        border-4 border-[var(--theme-primary)]
        hover:shadow-xl
      `,
      original: `
        ${baseStyle}
        rounded-lg shadow-lg hover:shadow-2xl
        border-2 border-[var(--theme-accent)]/30
      `,
      sketches: `
        ${baseStyle}
        border-2 border-dashed border-[var(--theme-primary)]
        hover:border-[var(--theme-accent)]
      `,
    }

    return themeStyles[currentTheme] || baseStyle
  }

  const getHoverVariant = () => {
    if (currentTheme === 'anime') return { scale: 1.08, y: -5 }
    if (currentTheme === 'sketches') return { scale: 1.02 }
    return { scale: 1.05 }
  }

  const handleClick = () => {
    if (item.link) {
      window.open(item.link, '_blank')
    } else {
      onClick()
    }
  }

  return (
    <motion.div
      className={getCardStyle()}
      onClick={handleClick}
      whileHover={getHoverVariant()}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Image Container */}
      <div className="relative w-full overflow-hidden bg-gray-200">
        <img
          src={item.cover || "/placeholder.svg?height=400&width=300&query=art%20piece"}
          alt={item.name}
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Info Overlay */}
      <motion.div
        className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-all duration-300 flex items-end p-4"
        whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.4)' }}
      >
        <div className="text-white opacity-0 hover:opacity-100 transition-opacity duration-300">
          <p className="font-bold text-lg text-balance">{item.name}</p>
          <p className="text-sm opacity-90">{item.description}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
