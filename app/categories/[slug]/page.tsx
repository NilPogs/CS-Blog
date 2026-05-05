import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getPostsByCategory } from '@/lib/posts';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} | CS Blog`,
    description: category.description || `Browse all posts in ${category.name}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const category = await getCategoryBySlug(params.slug);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(category.id);

  return (
    <div className="min-h-screen bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="mb-12">
          <nav className="text-sm mb-4">
            <Link href="/" className="text-gray-400 hover:text-orange-500 transition-colors">
              Home
            </Link>
            <span className="text-gray-600 mx-2">/</span>
            <Link href="/categories" className="text-gray-400 hover:text-orange-500 transition-colors">
              Categories
            </Link>
            <span className="text-gray-600 mx-2">/</span>
            <span className="text-white">{category.name}</span>
          </nav>

          <div className="bg-gradient-to-r from-orange-900/20 to-gray-800/20 border border-gray-800 rounded-lg p-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-xl text-gray-400 mb-4">{category.description}</p>
            )}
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No posts yet</h3>
            <p className="text-gray-400 mb-6">
              There are no published posts in this category yet. Check back soon!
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
