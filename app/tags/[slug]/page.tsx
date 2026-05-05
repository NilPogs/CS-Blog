import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTagBySlug, getPostsByTag } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

interface TagPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const tag = await getTagBySlug(params.slug);

  if (!tag) {
    return {
      title: 'Tag Not Found',
    };
  }

  return {
    title: `#${tag.name} | CS Blog`,
    description: `Browse all posts tagged with #${tag.name}`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const tag = await getTagBySlug(params.slug);

  if (!tag) {
    notFound();
  }

  const posts = await getPostsByTag(tag.id);

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag Header */}
        <div className="mb-12">
          <nav className="text-sm mb-4">
            <Link href="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <span className="text-gray-600 mx-2">/</span>
            <Link href="/tags" className="text-gray-400 hover:text-orange-500 transition-colors">
              Tags
            </Link>
            <span className="text-gray-600 mx-2">/</span>
            <span className="text-white">#{tag.name}</span>
          </nav>

          <div className="bg-gradient-to-r from-gray-800/20 to-gray-700/20 border border-gray-800 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">#</span>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {tag.name}
              </h1>
            </div>
            <div className="flex items-center gap-4 text-gray-500">
              <span>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</span>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800 flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No posts yet</h3>
            <p className="text-gray-400 mb-6">
              There are no published posts with this tag yet. Check back soon!
            </p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-colors"
            >
              Browse All Posts
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
