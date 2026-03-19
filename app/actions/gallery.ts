'use server'

export interface NotionArtItem {
  id: string
  name: string
  category: 'anime' | 'printmaking' | 'original' | 'sketches'
  cover: string
  description: string
  link: string
}

export async function fetchNotionGallery(): Promise<NotionArtItem[]> {
  const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID
  const NOTION_TOKEN = process.env.NOTION_TOKEN

  if (!NOTION_TOKEN) {
    console.error('NOTION_TOKEN environment variable is not set')
    return []
  }

  if (!NOTION_DATABASE_ID) {
    console.error('NOTION_DATABASE_ID environment variable is not set')
    return []
  }

  try {
    const allResults: any[] = []
    let hasMore = true
    let nextCursor: string | undefined = undefined

    // Paginate through all results
    while (hasMore) {
      const response = await fetch('https://api.notion.com/v1/databases/' + NOTION_DATABASE_ID + '/query', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NOTION_TOKEN}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          page_size: 100,
          ...(nextCursor ? { start_cursor: nextCursor } : {}),
        }),
        cache: 'no-store',
      })

      if (!response.ok) {
        const errorData = await response.json()
        console.error('Notion API error:', errorData.message)
        return []
      }

      const data = await response.json()
      allResults.push(...data.results)
      
      hasMore = data.has_more
      nextCursor = data.next_cursor
    }

    console.log('Notion returned total', allResults.length, 'items')
    
    return allResults.map((page: any) => {
      const properties = page.properties
      const coverFile = properties.cover?.files?.[0]
      const coverUrl = coverFile?.file?.url || coverFile?.external?.url || ''
      
      return {
        id: page.id,
        name: properties.name?.title?.[0]?.plain_text || 'Untitled',
        category: properties.category?.select?.name?.toLowerCase() || 'anime',
        cover: coverUrl,
        description: properties.description?.rich_text?.[0]?.plain_text || '',
        link: properties.link?.url || '',
      }
    })
  } catch (error) {
    console.error('Error fetching Notion gallery:', error)
    return []
  }
}
