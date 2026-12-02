export type ArtCategory = 'anime' | 'printmaking' | 'original' | 'sketches'

export interface ArtItem {
  id: string
  name: string
  category: ArtCategory
  cover: string
  description: string
  link: string
  aspectRatio?: string
}

export const DEMO_ARTWORKS: ArtItem[] = [
  {
    id: 'demo-anime-1',
    name: 'Sakura Reverie',
    category: 'anime',
    cover: '/anime-girl-with-sakura-flowers.jpg',
    description: 'Spring petals drifting across warm afternoon light — digital cel & soft airbrush study.',
    link: '',
  },
  {
    id: 'demo-anime-2',
    name: 'Lantern Festival Night',
    category: 'anime',
    cover: '/anime-festival-scene.jpg',
    description: 'Atmospheric summer matsuri scene exploring warm-cool color contrast.',
    link: '',
  },
  {
    id: 'demo-anime-3',
    name: 'Moonlit Blade',
    category: 'anime',
    cover: '/anime-warrior-under-moonlight.jpg',
    description: 'Dynamic silhouette & rim-lighting character illustration under silver moonlight.',
    link: '',
  },
  {
    id: 'demo-print-1',
    name: 'Crest of the Tide',
    category: 'printmaking',
    cover: '/minimalist-woodblock-print-waves.jpg',
    description: 'Minimalist woodblock study inspired by traditional ukiyo-e wave rhythm and negative space.',
    link: '',
  },
  {
    id: 'demo-print-2',
    name: 'Distant Peak in Mist',
    category: 'printmaking',
    cover: '/traditional-japanese-woodblock-print-mountain.jpg',
    description: 'Multi-block tonal layering on warm archival paper.',
    link: '',
  },
  {
    id: 'demo-orig-1',
    name: 'Hoard of the Astral Wyrm',
    category: 'original',
    cover: '/fantasy-dragon-on-treasure-with-gold.jpg',
    description: 'Original IP worldbuilding keyframe — ancient dragon guarding sunken gilded relics.',
    link: '',
  },
  {
    id: 'demo-orig-2',
    name: 'Sanctuary of the Luminous Tree',
    category: 'original',
    cover: '/fantasy-enchanted-forest-with-magical-glowing-tree.jpg',
    description: 'Environmental concept painting for an original fantasy narrative.',
    link: '',
  },
  {
    id: 'demo-orig-3',
    name: 'Voyage Beyond the Clouds',
    category: 'original',
    cover: '/dreamy-storybook-illustration-magical-journey.jpg',
    description: 'Storybook-inspired composition exploring scale, wonder, and atmospheric depth.',
    link: '',
  },
  {
    id: 'demo-sketch-1',
    name: 'Gesture Study — Hand',
    category: 'sketches',
    cover: '/detailed-pencil-sketch-hand-gesture.jpg',
    description: 'Graphite anatomy and plane-structure study focusing on tension and silhouette.',
    link: '',
  },
  {
    id: 'demo-sketch-2',
    name: 'Urban Perspective',
    category: 'sketches',
    cover: '/pencil-sketch-modern-buildings.jpg',
    description: 'Architectural linework and value blocking in 2B/4B pencil.',
    link: '',
  },
  {
    id: 'demo-sketch-3',
    name: 'Portrait in Charcoal',
    category: 'sketches',
    cover: '/pencil-sketch-portrait-face.jpg',
    description: 'Observational portrait study emphasizing lightplanes and subtle expression.',
    link: '',
  },
  {
    id: 'demo-sketch-4',
    name: 'Street Corner Croquis',
    category: 'sketches',
    cover: '/quick-pencil-sketch-street-scene-people.jpg',
    description: 'Rapid 5-minute observational sketch capturing everyday movement.',
    link: '',
  },
]
