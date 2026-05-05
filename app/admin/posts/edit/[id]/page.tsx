'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase';
import { useAuth } from '@/components/AuthProvider';

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams();
  const postId = params.id as string;
  const { user, isAdmin } = useAuth();
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featured_image: '',
    category_id: '',
    status: 'draft',
    is_featured: false,
    meta_description: '',
    meta_keywords: ''
  });

  useEffect(() => {
    if (!isAdmin) {
      router.push('/admin');
      return;
    }
    
    fetchPost();
    fetchCategories();
    fetchTags();
  }, [isAdmin, postId]);

  const fetchPost = async () => {
    try {
      const supabase = createClient();
      
      // Fetch post
      const { data: post, error: postError } = await supabase
        .from('posts')
        .select('*, post_tags(tag_id)')
        .eq('id', postId)
        .single();

      if (postError) throw postError;

      if (post) {
        setFormData({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt || '',
          content: post.content,
          featured_image: post.featured_image || '',
          category_id: post.category_id,
          status: post.status,
          is_featured: post.is_featured,
          meta_description: post.meta_description || '',
          meta_keywords: post.meta_keywords || ''
        });

        // Set selected tags
        const tagIds = post.post_tags?.map((pt: any) => pt.tag_id) || [];
        setSelectedTags(tagIds);
      }
    } catch (error: any) {
      alert('Error loading post: ' + error.message);
      router.push('/admin/posts');
    } finally {
      setInitialLoading(false);
    }
  };

  const fetchCategories = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (data) setCategories(data);
  };

  const fetchTags = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from('tags')
      .select('*')
      .order('name');
    
    if (data) setTags(data);
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title)
    });
  };

  const handleTagToggle = (tagId: string) => {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter(id => id !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent, status: 'draft' | 'published') => {
    e.preventDefault();
    setLoading(true);

    try {
      const supabase = createClient();
      
      // Update post
      const updateData: any = {
        ...formData,
        status,
        updated_at: new Date().toISOString()
      };

      // Set published_at if publishing for the first time
      if (status === 'published' && formData.status === 'draft') {
        updateData.published_at = new Date().toISOString();
      }

      const { error: postError } = await supabase
        .from('posts')
        .update(updateData)
        .eq('id', postId);

      if (postError) throw postError;

      // Delete existing post tags
      await supabase
        .from('post_tags')
        .delete()
        .eq('post_id', postId);

      // Insert new post tags
      if (selectedTags.length > 0) {
        const postTags = selectedTags.map(tagId => ({
          post_id: postId,
          tag_id: tagId
        }));

        const { error: tagsError } = await supabase
          .from('post_tags')
          .insert(postTags);

        if (tagsError) throw tagsError;
      }

      alert(`Post ${status === 'published' ? 'published' : 'updated'} successfully!`);
      router.push('/admin/posts');
    } catch (error: any) {
      alert('Error updating post: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin || initialLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Edit Post</h1>
        <button
          onClick={() => router.push('/admin/posts')}
          className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
        >
          ← Back to Posts
        </button>
      </div>

      <form className="space-y-6">
        {/* Basic Info */}
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">Basic Information</h2>
          
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={handleTitleChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Slug *</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Excerpt</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={3}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Featured Image URL</label>
            <input
              type="url"
              value={formData.featured_image}
              onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              placeholder="https://example.com/image.jpg"
            />
            {formData.featured_image && (
              <img 
                src={formData.featured_image} 
                alt="Preview" 
                className="mt-2 w-48 h-32 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">Content</h2>
          
          <div>
            <label className="block text-sm font-medium mb-2">Content (Markdown) *</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={20}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:border-orange-500"
              placeholder="Write your content in Markdown..."
              required
            />
            <p className="text-xs text-gray-400 mt-2">
              Supports Markdown: **bold**, *italic*, # Heading, - List, [link](url), ![alt](image)
            </p>
          </div>
        </div>

        {/* Categories & Tags */}
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">Categories & Tags</h2>
          
          <div>
            <label className="block text-sm font-medium mb-2">Category *</label>
            <select
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Tags</label>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => handleTagToggle(tag.id)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedTags.includes(tag.id)
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {tag.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SEO */}
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">SEO Settings</h2>
          
          <div>
            <label className="block text-sm font-medium mb-2">Meta Description</label>
            <textarea
              value={formData.meta_description}
              onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
              rows={3}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              maxLength={160}
            />
            <p className="text-xs text-gray-400 mt-1">{formData.meta_description.length}/160 characters</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Meta Keywords (comma-separated)</label>
            <input
              type="text"
              value={formData.meta_keywords}
              onChange={(e) => setFormData({ ...formData, meta_keywords: e.target.value })}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-500"
              placeholder="counter-strike, cs2, gaming"
            />
          </div>
        </div>

        {/* Options */}
        <div className="bg-gray-800 rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">Options</h2>
          
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.is_featured}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              className="w-4 h-4 text-orange-500 bg-gray-900 border-gray-700 rounded focus:ring-orange-500"
            />
            <span>Feature this post on homepage</span>
          </label>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'draft')}
            disabled={loading}
            className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save as Draft'}
          </button>
          <button
            type="button"
            onClick={(e) => handleSubmit(e, 'published')}
            disabled={loading}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Publishing...' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/posts')}
            className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
