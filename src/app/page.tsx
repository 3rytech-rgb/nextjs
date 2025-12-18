import { wordpressAPI } from '@/lib/wordpress/api';
import { ArticleCard } from '@/components/article/ArticleCard';
import { WordPressPost } from '@/types';

async function getHomepageData() {
  try {
    const posts = await wordpressAPI.getPosts({ per_page: 12 });
    return { posts, error: null };
  } catch (error) {
    console.error('Error fetching homepage data:', error);
    return { posts: [], error: 'Failed to load content' };
  }
}

export default async function HomePage() {
  const { posts, error } = await getHomepageData();

  // Split posts into different sections
  const featuredPosts = posts.slice(0, 3);
  const latestPosts = posts.slice(3, 9);
  const sidebarPosts = posts.slice(9, 12);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breaking News Ticker */}
      <div className="bg-red-600 text-white py-2 mb-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4">
            <span className="font-bold text-sm uppercase tracking-wide">Breaking News</span>
            <div className="flex-1 overflow-hidden">
              <div className="animate-marquee whitespace-nowrap">
                {posts.slice(0, 5).map((post, index) => (
                  <span key={post.id} className="mx-8 text-sm">
                    {post.title}
                    {index < 4 && <span className="mx-4">•</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
          {error}
        </div>
      )}

       {/* Top Stories */}
       <section className="mb-12">
         <h2 className="text-2xl font-bold mb-6 text-gray-900">Top Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <ArticleCard
              key={post.id}
              article={post}
              size="large"
              showExcerpt={true}
              showAuthor={true}
              showCategory={true}
            />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Latest News */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestPosts.map((post) => (
                <ArticleCard
                  key={post.id}
                  article={post}
                  size="medium"
                  showExcerpt={true}
                  showAuthor={true}
                  showCategory={true}
                />
              ))}
            </div>
          </section>

          {/* Category Sections */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Malaysia News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.slice(0, 3).map((post) => (
                <ArticleCard
                  key={post.id}
                  article={post}
                  size="medium"
                  showExcerpt={false}
                  showAuthor={false}
                  showCategory={false}
                />
              ))}
            </div>
          </section>

          {/* Advertisement Placeholder */}
          <div className="bg-gray-200 h-32 flex items-center justify-center mb-8">
            <span className="text-gray-500">Advertisement</span>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
           {/* Now Trending */}
           <section className="mb-8">
             <h3 className="text-lg font-bold mb-4 text-gray-900">Now Trending</h3>
            <div className="space-y-4">
              {sidebarPosts.map((post, index) => (
                <div key={post.id} className="flex space-x-3">
                  <span className="text-2xl font-bold text-red-600 w-8 text-center">
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-900 hover:text-red-600 transition-colors line-clamp-2">
                      <a href="#">{post.title}</a>
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {post.categories.nodes[0]?.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Advertisement Placeholder */}
          <div className="bg-gray-200 h-64 flex items-center justify-center mb-8">
            <span className="text-gray-500">Advertisement</span>
          </div>

          {/* Latest Posts */}
          <section>
            <h3 className="text-lg font-bold mb-4 text-gray-900">Latest Posts</h3>
            <div className="space-y-4">
              {posts.slice(0, 5).map((post) => (
                <div key={post.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <h4 className="font-medium text-sm text-gray-900 hover:text-red-600 transition-colors line-clamp-2 mb-2">
                    <a href="#">{post.title}</a>
                  </h4>
                  <p className="text-xs text-gray-500">
                    {post.author.node.name} • {new Date(post.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
