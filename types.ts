export interface CosmicImage {
  url?: string
  imgix_url?: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type?: string
}

export interface OpeningHours {
  days?: string
  hours?: string
}

export interface SocialLink {
  platform?: string
  url?: string
}

export interface RestaurantInfo extends CosmicObject {
  metadata?: {
    name?: string
    tagline?: string
    about?: string
    address?: string
    phone?: string
    email?: string
    hours?: OpeningHours[] | null
    reservation_url?: string
    social_links?: SocialLink[] | null
    image?: CosmicImage | null
  }
}

export interface MenuCategory extends CosmicObject {
  metadata?: {
    description?: string
    display_order?: number
    image?: CosmicImage | null
  }
}

export type DietaryTag =
  | 'Vegetarian'
  | 'Vegan'
  | 'Gluten-Free'
  | 'Contains Seafood'
  | 'Contains Dairy'
  | 'Contains Nuts'
  | "Chef's Pick"
  | 'Shareable'
  | 'Alcohol-Free'

export interface MenuItem extends CosmicObject {
  metadata?: {
    description?: string
    price?: number
    category?: MenuCategory | string | null
    featured?: boolean
    dietary_tags?: DietaryTag[] | null
    image?: CosmicImage | null
    display_order?: number
  }
}

export interface MenuGroup {
  category: MenuCategory
  items: MenuItem[]
}