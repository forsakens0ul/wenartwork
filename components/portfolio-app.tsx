'use client'

import { useState, useEffect } from 'react'
import { useTheme } from '@/contexts/theme-context'
import Sidebar from './sidebar'
import Gallery from './gallery'
import Lightbox from './lightbox'
import { motion } from 'framer-motion'
import { fetchNotionGallery } from '@/app/actions/gallery'

interface ArtItem {
  id: string
  name: string
  category: 'anime' | 'printmaking' | 'original' | 'sketches'
  cover: string
  description: string
  link: string
  aspectRatio?: string
}

export default function PortfolioApp() {
  const { currentTheme } = useTheme()
  const [selectedItem, setSelectedItem] = useState<ArtItem | null>(null)
  const [artItems, setArtItems] = useState<ArtItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true)
      const items = await fetchNotionGallery()
      setArtItems(items)
      setLoading(false)
    }
    loadGallery()
  }, [])

  const filteredItems = artItems.filter(item => item.category === currentTheme)

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <motion.div
          key={currentTheme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {loading ? (
            <div className="flex items-center justify-center h-screen text-[var(--theme-text)]">
              <p className="text-lg">Loading gallery...</p>
            </div>
          ) : (
            <Gallery items={filteredItems} onSelectItem={setSelectedItem} />
          )}
        </motion.div>
      </main>
      <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}
