export interface Design {
  id: string
  title: string
  description: string
  category: string
  tags: string[]
  thumbnail: string
  images?: string[]
  codeSnippet?: string
  prompt?: string // ライブコーディング時のプロンプト（Prompt Hub APIから取得予定）
  promptId?: string // Prompt Hub APIのプロンプトID
  language?: string
  framework?: string
  createdAt: Date
  updatedAt: Date
  likes: number
  views: number
  price?: number // デザインの価格（円）
  isPurchased?: boolean // ユーザーが購入済みかどうか
}

export interface Category {
  id: string
  name: string
  slug: string
  count: number
}

export interface FilterOptions {
  categories: string[]
  tags: string[]
  languages: string[]
  frameworks: string[]
  sortBy: 'latest' | 'popular' | 'trending'
}