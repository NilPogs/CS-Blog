import { createClient } from './supabase';
import type { Post, Category, Tag, Comment } from '@/types';

const supabase = createClient();

// Fetch all posts with author, category, and tags
export async function getPosts(options?: {
  limit?: number;
  featured?: boolean;
  categorySlug?: string;
  tagSlug?: string;
  search?: string;
}) {
  let query = supabase
    .from('posts')
    .select(`
      *,
      author:profiles(id, username, avatar_url, bio),
      category:categories(id, name, slug),
      post_tags(tag:tags(id, name, slug)),
      likes:post_likes(count),
      comments:post_comments(count)
    `)
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (options?.featured) {
    query = query.eq('is_featured', true);
  }

  if (options?.categorySlug) {
    query = query.eq('categories.slug', options.categorySlug);
  }

  if (options?.search) {
    query = query.or(`title.ilike.%${options.search}%,content.ilike.%${options.search}%`);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching posts:', error);
    return [];
  }

  return data as Post[];
}

// Fetch single post by slug
export async function getPostBySlug(slug: string) {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      author:profiles(id, username, avatar_url, bio),
      category:categories(id, name, slug),
      post_tags(tag:tags(id, name, slug))
    `)
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching post:', error);
    return null;
  }

  // Increment view count
  await supabase.rpc('increment_post_views', { post_id: data.id });

  return data as Post;
}

// Fetch all categories
export async function getCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  return data as Category[];
}

// Fetch category by slug with post count
export async function getCategoryBySlug(slug: string) {
  const { data, error } = await supabase
    .from('categories')
    .select('*, posts(count)')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching category:', error);
    return null;
  }

  return data as Category;
}

// Fetch all tags
export async function getTags() {
  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .order('name');

  if (error) {
    console.error('Error fetching tags:', error);
    return [];
  }

  return data as Tag[];
}

// Fetch tag by slug
export async function getTagBySlug(slug: string) {
  const { data, error } = await supabase
    .from('tags')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching tag:', error);
    return null;
  }

  return data as Tag;
}

// Fetch posts by tag
export async function getPostsByTag(tagSlug: string) {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      *,
      author:profiles(id, username, avatar_url, bio),
      category:categories(id, name, slug),
      post_tags!inner(tag:tags!inner(id, name, slug))
    `)
    .eq('post_tags.tag.slug', tagSlug)
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (error) {
    console.error('Error fetching posts by tag:', error);
    return [];
  }

  return data as Post[];
}

// Fetch comments for a post
export async function getComments(postId: string) {
  const { data, error } = await supabase
    .from('post_comments')
    .select(`
      *,
      author:profiles(id, username, avatar_url)
    `)
    .eq('post_id', postId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching comments:', error);
    return [];
  }

  return data as Comment[];
}

// Add a comment
export async function addComment(postId: string, content: string, userId: string) {
  const { data, error } = await supabase
    .from('post_comments')
    .insert({
      post_id: postId,
      user_id: userId,
      content,
    })
    .select()
    .single();

  if (error) {
    console.error('Error adding comment:', error);
    return null;
  }

  return data;
}

// Toggle like on a post
export async function toggleLike(postId: string, userId: string) {
  // Check if already liked
  const { data: existing } = await supabase
    .from('post_likes')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single();

  if (existing) {
    // Unlike
    const { error } = await supabase
      .from('post_likes')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId);

    return !error;
  } else {
    // Like
    const { error } = await supabase
      .from('post_likes')
      .insert({ post_id: postId, user_id: userId });

    return !error;
  }
}

// Toggle bookmark on a post
export async function toggleBookmark(postId: string, userId: string) {
  // Check if already bookmarked
  const { data: existing } = await supabase
    .from('post_bookmarks')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single();

  if (existing) {
    // Remove bookmark
    const { error } = await supabase
      .from('post_bookmarks')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId);

    return !error;
  } else {
    // Add bookmark
    const { error } = await supabase
      .from('post_bookmarks')
      .insert({ post_id: postId, user_id: userId });

    return !error;
  }
}

// Check if user liked a post
export async function checkUserLike(postId: string, userId: string) {
  const { data } = await supabase
    .from('post_likes')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single();

  return !!data;
}

// Check if user bookmarked a post
export async function checkUserBookmark(postId: string, userId: string) {
  const { data } = await supabase
    .from('post_bookmarks')
    .select('id')
    .eq('post_id', postId)
    .eq('user_id', userId)
    .single();

  return !!data;
}
