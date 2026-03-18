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
    console.log('[v0] Fetching Notion gallery, Database ID exists:', !!NOTION_DATABASE_ID, 'Token exists:', !!NOTION_TOKEN)
    
    const response = await fetch('https://api.notion.com/v1/databases/' + NOTION_DATABASE_ID + '/query', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        page_size: 100,
      }),
      cache: 'no-store',
    })

    console.log('[v0] Notion API response status:', response.status)

    if (!response.ok) {
      const errorData = await response.json()
      console.error('[v0] Notion API error:', errorData.message)
      return []
    }

    const data = await response.json()
    console.log('[v0] Notion returned', data.results?.length || 0, 'items')
    
    return data.results.map((page: any) => {
      const properties = page.properties
      
      return {
        id: page.id,
        name: properties.name?.title?.[0]?.plain_text || 'Untitled',
        category: properties.category?.select?.name?.toLowerCase() || 'anime',
        cover: properties.cover?.files?.[0]?.file?.url || properties.cover?.files?.[0]?.external?.url || '',
        description: properties.description?.rich_text?.[0]?.plain_text || '',
        link: properties.link?.url || '',
      }
    })
  } catch (error) {
    console.error('Error fetching Notion gallery:', error)
    return []
  }
}
