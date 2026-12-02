'use client'

import { useState, useEffect, useMemo } from 'react'
import { useTheme, ThemeName } from '@/contexts/theme-context'
import Sidebar from './sidebar'
import Gallery from './gallery'
import Lightbox from './lightbox'
import { fetchNotionGallery } from '@/app/actions/gallery'
import type { ArtItem } from '@/lib/art-data'

function GallerySkeleton() {
  return (
    <div className="px-6 py-10 pt-16 md:pt-12 md:px-12 lg:px-14 max-w-7xl mx-auto">
      <div className="mb-10 pb-8 border-b border-[var(--theme-border-color)] space-y-3">
        <div className="h-6 w-44 rounded-full bg-[var(--theme-text)]/10 animate-pulse" />
        <div className="h-11 w-72 rounded-xl bg-[var(--theme-text)]/10 animate-pulse" />
        <div className="h-4 w-96 max-w-full rounded bg-[var(--theme-text)]/10 animate-pulse" />
      </div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {[260, 340, 290, 320, 240, 300].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}px` }}
            className="break-inside-avoid rounded-2xl bg-[var(--theme-text)]/10 animate-pulse"
          />
        ))}
      </div>
    </div>
  )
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

  const counts = useMemo(() => {
    const result: Record<ThemeName, number> = {
      anime: 0,
      printmaking: 0,
      original: 0,
      sketches: 0,
    }
    for (const item of artItems) {
      if (item.category in result) {
        result[item.category] += 1
      }
    }
    return result
  }, [artItems])

  const filteredItems = useMemo(
    () => artItems.filter((item) => item.category === currentTheme),
    [artItems, currentTheme]
  )

  return (
    <div className="flex h-screen overflow-hidden theme-canvas-bg">
      <Sidebar counts={counts} />
      <main className="flex-1 overflow-y-auto">
        {loading ? (
          <GallerySkeleton />
        ) : (
          <Gallery items={filteredItems} onSelectItem={setSelectedItem} />
        )}
      </main>
      <Lightbox
        item={selectedItem}
        items={filteredItems}
        onSelect={setSelectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
