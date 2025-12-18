// src/app/[category]/page.tsx
import { wordpressAPI } from '@/lib/wordpress/api';
import { ArticleCard } from '@/components/article/ArticleCard';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
  params: {
    category: string;
  };
  searchParams: {
    page?: string;
  };
}

async function getCategoryData(slug: string, page: number = 1) {
  try {
    // For mock data, show all posts for any category request
    const posts = await wordpressAPI.getPosts({ per_page: 12 });

    // Mock category data
    const category = {
      id: '1',
      name: slug ? slug.charAt(0).toUpperCase() + slug.slice(1).replace('-', ' ') : 'Category',
      slug: slug || 'category'
    };

    return { posts, category, error: null };
  } catch (error) {
    console.error('Error fetching category data:', error);
    return { posts: [], category: null, error: 'Failed to load category' };
  }
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await getCategoryData(params.category);

  if (!category) {
    return {
      title: 'Category Not Found | The Sun Malaysia'
    };
  }

  return {
    title: `${category.name} | The Sun Malaysia`,
    description: `Latest news and articles in ${category.name} from The Sun Malaysia`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const resolvedParams = await params;

  // Debug: log the category
  console.log('Category:', resolvedParams.category);

  // Exclude WordPress paths from Next.js routing
  if (resolvedParams.category.startsWith('wp-') ||
      resolvedParams.category.includes('.php') ||
      resolvedParams.category === 'wp-json' ||
      resolvedParams.category === 'wp-admin' ||
      resolvedParams.category === 'wp-login' ||
      resolvedParams.category === 'wp-content' ||
      resolvedParams.category === 'wp-includes' ||
      resolvedParams.category === 'xmlrpc') {
    console.log('NotFound called for category:', resolvedParams.category);
    notFound();
  }

  const page = parseInt(searchParams.page || '1');
  const { posts, category, error } = await getCategoryData(resolvedParams.category, page);

  // Always show content for demo purposes
  const displayCategory = category || {
    id: '1',
    name: resolvedParams.category ? resolvedParams.category.charAt(0).toUpperCase() + resolvedParams.category.slice(1).replace('-', ' ') : 'Category',
    slug: resolvedParams.category || 'category'
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <a href="/" className="hover:text-red-600 transition-colors">Home</a>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium">{displayCategory.name}</li>
        </ol>
      </nav>

      {/* Category Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{displayCategory.name}</h1>
        <p className="text-gray-600">
          Latest news and updates in {displayCategory.name.toLowerCase()}
        </p>
      </header>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
          {error}
        </div>
      )}

      {/* Articles Grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {posts.map((post) => (
            <ArticleCard
              key={post.id}
              article={post}
              size="medium"
              showExcerpt={true}
              showAuthor={true}
              showCategory={false}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No articles found in this category.</p>
        </div>
      )}

      {/* Pagination */}
      {posts.length >= 12 && (
        <div className="flex justify-center space-x-2">
          {page > 1 && (
            <a
              href={`?page=${page - 1}`}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
            >
              Previous
            </a>
          )}

          <span className="px-4 py-2 bg-red-600 text-white rounded">
            Page {page}
          </span>

          {posts.length === 12 && (
            <a
              href={`?page=${page + 1}`}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
            >
              Next
            </a>
          )}
        </div>
      )}

      {/* Advertisement Placeholder */}
      <div className="bg-gray-200 h-32 flex items-center justify-center mt-8">
        <span className="text-gray-500">Advertisement</span>
      </div>
    </div>
  );
}