import { Database } from './database'

// Export database types
export type { Database }

// Convenience types for tables
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Post = Database['public']['Tables']['posts']['Row']
export type Category = Database['public']['Tables']['categories']['Row']
export type Tag = Database['public']['Tables']['tags']['Row']
export type Comment = Database['public']['Tables']['comments']['Row']
export type Like = Database['public']['Tables']['likes']['Row']
export type Bookmark = Database['public']['Tables']['bookmarks']['Row']
export type PostView = Database['public']['Tables']['post_views']['Row']

// Extended types with relationships
export interface PostWithRelations extends Post {
  author?: Profile
  category?: Category
  tags?: Tag[]
  comments_count?: number
  likes_count?: number
  bookmarks_count?: number
  views_count?: number
  user_has_liked?: boolean
  user_has_bookmarked?: boolean
}

export interface CommentWithAuthor extends Comment {
  author?: Profile
}

// Form types for creating/updating
export interface PostFormData {
  title: string
  slug: string
  excerpt?: string
  content: string
  featured_image?: string
  category_id?: string
  tags?: string[]
  status?: 'draft' | 'published'
  is_featured?: boolean
}

export interface CommentFormData {
  post_id: string
  content: string
  parent_id?: string
}

export interface ProfileFormData {
  username?: string
  full_name?: string
  avatar_url?: string
  bio?: string
}

// Filter and search types
export interface PostFilters {
  category?: string
  tag?: string
  search?: string
  status?: 'draft' | 'published'
  featured?: boolean
  author_id?: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Analytics types
export interface PostAnalytics {
  post_id: string
  views: number
  likes: number
  comments: number
  bookmarks: number
}

export interface DashboardStats {
  total_posts: number
  published_posts: number
  draft_posts: number
  total_comments: number
  total_views: number
  total_likes: number
}
