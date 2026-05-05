import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/types';

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const cardClass = featured
    ? 'group relative overflow-hidden rounded-xl bg-gray-800 hover:bg-gray-750 transition-all duration-300 h-full'
    : 'group relative overflow-hidden rounded-lg bg-gray-800 hover:bg-gray-750 transition-all duration-300 h-full';

  const imageHeight = featured ? 'h-64' : 'h-48';

  return (
    <Link href={`/posts/${post.slug}`} className={cardClass}>
      <div className="relative">
        {post.featured_image ? (
          <div className={`relative ${imageHeight} overflow-hidden`}>
            <Image
              src={post.featured_image}
              alt={post.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
          </div>
        ) : (
          <div className={`${imageHeight} bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center`}>
            <svg className="w-16 h-16 text-white/20" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
            </svg>
          </div>
        )}
        
        {post.category && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500 text-white text-xs font-semibold rounded-full">
            {post.category.name}
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className={`font-bold text-white mb-2 group-hover:text-orange-500 transition-colors ${featured ? 'text-2xl' : 'text-xl'}`}>
          {post.title}
        </h3>
        
        {post.excerpt && (
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            {post.author?.avatar_url ? (
              <Image
                src={post.author.avatar_url}
                alt={post.author.username}
                width={24}
                height={24}
                className="rounded-full"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center">
                <span className="text-xs text-gray-400">
                  {post.author?.username?.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <span>{post.author?.username}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <span>{post.view_count || 0}</span>
            </span>
            
            {post.post_tags && post.post_tags.length > 0 && (
              <span className="flex items-center space-x-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span>{post.post_tags.length}</span>
              </span>
            )}
          </div>
        </div>

        {post.post_tags && post.post_tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.post_tags.slice(0, 3).map((pt: any) => (
              <span
                key={pt.tag.id}
                className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded"
              >
                {pt.tag.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
