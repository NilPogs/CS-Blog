'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/auth';
import { FileText, FolderOpen, Tag, MessageSquare, Eye, Heart, TrendingUp } from 'lucide-react';

interface Stats {
  totalPosts: number;
  publishedPosts: number;
  draftPosts: number;
  totalCategories: number;
  totalTags: number;
  totalComments: number;
  totalViews: number;
  totalLikes: number;
}

interface RecentPost {
  id: string;
  title: string;
  status: string;
  created_at: string;
  views: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalCategories: 0,
    totalTags: 0,
    totalComments: 0,
    totalViews: 0,
    totalLikes: 0,
  });
  const [recentPosts, setRecentPosts] = useState<RecentPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);

    try {
      // Get posts stats
      const { data: posts } = await supabase
        .from('posts')
        .select('id, status, views, likes');

      const totalPosts = posts?.length || 0;
      const publishedPosts = posts?.filter(p => p.status === 'published').length || 0;
      const draftPosts = posts?.filter(p => p.status === 'draft').length || 0;
      const totalViews = posts?.reduce((sum, p) => sum + (p.views || 0), 0) || 0;
      const totalLikes = posts?.reduce((sum, p) => sum + (p.likes || 0), 0) || 0;

      // Get categories count
      const { count: categoriesCount } = await supabase
        .from('categories')
        .select('*', { count: 'exact', head: true });

      // Get tags count
      const { count: tagsCount } = await supabase
        .from('tags')
        .select('*', { count: 'exact', head: true });

      // Get comments count
      const { count: commentsCount } = await supabase
        .from('comments')
        .select('*', { count: 'exact', head: true });

      // Get recent posts
      const { data: recent } = await supabase
        .from('posts')
        .select('id, title, status, created_at, views')
        .order('created_at', { ascending: false })
        .limit(5);

      setStats({
        totalPosts,
        publishedPosts,
        draftPosts,
        totalCategories: categoriesCount || 0,
        totalTags: tagsCount || 0,
        totalComments: commentsCount || 0,
        totalViews,
        totalLikes,
      });

      setRecentPosts(recent || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Posts',
      value: stats.totalPosts,
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      link: '/admin/posts',
    },
    {
      title: 'Published',
      value: stats.publishedPosts,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
      link: '/admin/posts',
    },
    {
      title: 'Drafts',
      value: stats.draftPosts,
      icon: FileText,
      color: 'from-yellow-500 to-yellow-600',
      link: '/admin/posts',
    },
    {
      title: 'Categories',
      value: stats.totalCategories,
      icon: FolderOpen,
      color: 'from-purple-500 to-purple-600',
      link: '/admin/categories',
    },
    {
      title: 'Tags',
      value: stats.totalTags,
      icon: Tag,
      color: 'from-pink-500 to-pink-600',
      link: '/admin/tags',
    },
    {
      title: 'Comments',
      value: stats.totalComments,
      icon: MessageSquare,
      color: 'from-indigo-500 to-indigo-600',
      link: '/admin/comments',
    },
    {
      title: 'Total Views',
      value: stats.totalViews,
      icon: Eye,
      color: 'from-orange-500 to-orange-600',
      link: '/admin/analytics',
    },
    {
      title: 'Total Likes',
      value: stats.totalLikes,
      icon: Heart,
      color: 'from-red-500 to-red-600',
      link: '/admin/analytics',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Overview of your CS Blog</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.link}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all hover:transform hover:scale-105"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${card.color}`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
              <h3 className="text-gray-400 text-sm mb-1">{card.title}</h3>
              <p className="text-3xl font-bold text-white">{card.value}</p>
            </Link>
          );
        })}
      </div>

      {/* Recent Posts */}
      <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Recent Posts</h2>
            <Link
              href="/admin/posts"
              className="text-orange-500 hover:text-orange-400 text-sm font-medium"
            >
              View All
            </Link>
          </div>
        </div>
        <div className="divide-y divide-gray-700">
          {recentPosts.length === 0 ? (
            <div className="p-6 text-center text-gray-400">
              No posts yet. Create your first post!
            </div>
          ) : (
            recentPosts.map((post) => (
              <Link
                key={post.id}
                href={`/admin/posts/${post.id}`}
                className="p-6 hover:bg-gray-750 transition-colors flex items-center justify-between"
              >
                <div className="flex-1">
                  <h3 className="text-white font-medium mb-1">{post.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                    <span className="flex items-center">
                      <Eye size={14} className="mr-1" />
                      {post.views || 0}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.status === 'published'
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-yellow-500/20 text-yellow-400'
                  }`}
                >
                  {post.status}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/posts/new"
          className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl p-6 text-white hover:shadow-lg transition-all hover:transform hover:scale-105"
        >
          <FileText size={32} className="mb-3" />
          <h3 className="text-xl font-bold mb-2">Create New Post</h3>
          <p className="text-white/80">Start writing your next article</p>
        </Link>

        <Link
          href="/admin/analytics"
          className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white hover:shadow-lg transition-all hover:transform hover:scale-105"
        >
          <TrendingUp size={32} className="mb-3" />
          <h3 className="text-xl font-bold mb-2">View Analytics</h3>
          <p className="text-white/80">Check your blog performance</p>
        </Link>
      </div>
    </div>
  );
}
