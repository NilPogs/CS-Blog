export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-900 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
              CS2 Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Your ultimate source for Counter-Strike 2 news, guides, and community content
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/posts"
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Browse Posts
              </a>
              <a
                href="/categories"
                className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Explore Categories
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-orange-400">
            Featured Posts
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder Featured Posts */}
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-orange-500 transition-colors duration-200"
              >
                <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                  <span className="text-gray-500 text-lg">Featured Post {item}</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-orange-500/20 text-orange-400 text-xs font-semibold px-3 py-1 rounded">
                      Guide
                    </span>
                    <span className="text-gray-500 text-sm">5 min read</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white hover:text-orange-400 transition-colors">
                    Featured CS2 Post Title {item}
                  </h3>
                  <p className="text-gray-400 mb-4">
                    This is a placeholder for featured post content. Coming soon with real data from Supabase...
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>By Admin</span>
                    <span>Dec 20, 2024</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-orange-400">
            Recent Posts
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Placeholder Recent Posts */}
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-orange-500 transition-colors duration-200"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/3">
                    <div className="h-40 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500">Post {item}</span>
                    </div>
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-blue-500/20 text-blue-400 text-xs font-semibold px-3 py-1 rounded">
                        News
                      </span>
                      <span className="text-gray-500 text-sm">3 min read</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-white hover:text-orange-400 transition-colors">
                      Recent CS2 Post Title {item}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      Placeholder content for recent posts. Database integration coming in next parts...
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>By Admin</span>
                      <span>Dec 20, 2024</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="/posts"
              className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200 inline-block"
            >
              View All Posts
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-800">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center text-orange-400">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Guides', 'News', 'Updates', 'Strategies', 'Reviews', 'Community', 'Tutorials', 'Esports'].map(
              (category) => (
                <a
                  key={category}
                  href={`/categories/${category.toLowerCase()}`}
                  className="bg-gray-900 hover:bg-orange-500/20 border border-gray-700 hover:border-orange-500 rounded-lg p-6 text-center transition-all duration-200 group"
                >
                  <h3 className="text-lg font-bold text-white group-hover:text-orange-400 transition-colors">
                    {category}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2">View posts</p>
                </a>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-orange-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Stay Updated with CS2 Content
          </h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Get the latest news, guides, and updates delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
            <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
