'use server'

import { ArtCategory, ArtItem, DEMO_ARTWORKS } from '@/lib/art-data'

export type NotionArtItem = ArtItem

const VALID_CATEGORIES = new Set<ArtCategory>([
  'anime',
  'printmaking',
  'original',
  'sketches',
])

function normalizeCategory(raw?: string): ArtCategory {
  const value = raw?.trim().toLowerCase() as ArtCategory | undefined
  return value && VALID_CATEGORIES.has(value) ? value : 'anime'
}

export async function fetchNotionGallery(): Promise<NotionArtItem[]> {
  const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID
  const NOTION_TOKEN = process.env.NOTION_TOKEN

  if (!NOTION_TOKEN || !NOTION_DATABASE_ID) {
    return DEMO_ARTWORKS
  }

  try {
    const allResults: any[] = []
    let hasMore = true
    let nextCursor: string | undefined = undefined

    while (hasMore) {
      const response: Response = await fetch(
        `https://api.notion.com/v1/databases/${NOTION_DATABASE_ID}/query`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${NOTION_TOKEN}`,
            'Notion-Version': '2022-06-28',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            page_size: 100,
            ...(nextCursor ? { start_cursor: nextCursor } : {}),
          }),
          cache: 'no-store',
        }
      )

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('Notion API error:', errorData.message || response.status)
        return DEMO_ARTWORKS
      }

      const data: { results?: any[]; has_more?: boolean; next_cursor?: string | null } =
        await response.json()
      allResults.push(...(data.results || []))

      hasMore = Boolean(data.has_more)
      nextCursor = data.next_cursor ?? undefined
    }

    if (allResults.length === 0) {
      return []
    }

    return allResults.map((page: any) => {
      const properties = page.properties || {}
      const coverFile = properties.cover?.files?.[0]
      const coverUrl = coverFile?.file?.url || coverFile?.external?.url || ''

      return {
        id: page.id,
        name: properties.name?.title?.[0]?.plain_text || 'Untitled',
        category: normalizeCategory(properties.category?.select?.name),
        cover: coverUrl,
        description: properties.description?.rich_text?.[0]?.plain_text || '',
        link: properties.link?.url || '',
      }
    })
  } catch (error) {
    console.error('Error fetching Notion gallery:', error)
    return DEMO_ARTWORKS
  }
}
