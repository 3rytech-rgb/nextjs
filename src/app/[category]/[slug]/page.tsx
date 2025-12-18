// src/app/[category]/[slug]/page.tsx
import { wordpressAPI } from '@/lib/wordpress/api';
import { formatDate, stripHtml } from '@/lib/utils';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

interface ArticlePageProps {
  params: {
    category: string;
    slug: string;
  };
}

async function getArticleData(slug: string) {
  try {
    const article = await wordpressAPI.getPost(slug);
    return { article, error: null };
  } catch (error) {
    console.error('Error fetching article data:', error);
    return { article: null, error: 'Failed to load article' };
  }
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { article } = await getArticleData(params.slug);

  if (!article) {
    return {
      title: 'Article Not Found | The Sun Malaysia'
    };
  }

  return {
    title: `${article.title} | The Sun Malaysia`,
    description: stripHtml(article.excerpt || '').substring(0, 160),
    authors: [{ name: article.author.node.name }],
    publishedTime: article.date,
    modifiedTime: article.modified,
    openGraph: {
      title: article.title,
      description: stripHtml(article.excerpt || '').substring(0, 160),
      images: article.featuredImage ? [article.featuredImage.node.sourceUrl] : [],
      publishedTime: article.date,
      modifiedTime: article.modified,
      authors: [article.author.node.name],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: stripHtml(article.excerpt || '').substring(0, 160),
      images: article.featuredImage ? [article.featuredImage.node.sourceUrl] : [],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  // Exclude WordPress paths from Next.js routing
  if (params.category.startsWith('wp-') ||
      params.category.includes('.php') ||
      params.category === 'wp-json' ||
      params.category === 'wp-admin' ||
      params.category === 'wp-login' ||
      params.category === 'wp-content' ||
      params.category === 'wp-includes' ||
      params.category === 'xmlrpc') {
    notFound();
  }

  const { article, error } = await getArticleData(params.slug);

  if (!article) {
    notFound();
  }

  const readingTime = Math.ceil(stripHtml(article.content || '').split(/\s+/).length / 200);

  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center space-x-2 text-sm text-gray-600">
          <li>
            <a href="/" className="hover:text-red-600 transition-colors">Home</a>
          </li>
          {article.categories.nodes.map((category, index) => (
            <li key={category.slug} className="flex items-center space-x-2">
              <span>/</span>
              <a
                href={`/${category.slug}`}
                className="hover:text-red-600 transition-colors"
              >
                {category.name}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Article Header */}
      <header className="mb-8">
        <div className="flex items-center space-x-2 text-sm text-red-600 mb-4">
          {article.categories.nodes.map((category) => (
            <Link
              key={category.slug}
              href={`/${category.slug}`}
              className="hover:text-red-800 transition-colors"
            >
              {category.name}
            </Link>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
          <div className="flex items-center space-x-4">
            <span>By <strong>{article.author.node.name}</strong></span>
            <time dateTime={article.date}>
              {formatDate(article.date)}
            </time>
            <span>{readingTime} min read</span>
          </div>

          {/* Social Share Buttons */}
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </button>
            <button className="p-2 text-gray-600 hover:text-blue-800 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
              </svg>
            </button>
            <button className="p-2 text-gray-600 hover:text-red-600 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C8.396 0 7.609.035 6.298.129c-1.31.094-2.207.247-2.988.532a5.924 5.924 0 00-2.13.978A5.924 5.924 0 00.532 3.57c-.285.781-.438 1.678-.532 2.988C.035 7.609 0 8.396 0 12.017s.035 4.408.129 5.719c.094 1.31.247 2.207.532 2.988a5.924 5.924 0 001.978 2.13 5.924 5.924 0 002.13.978c.781.285 1.678.438 2.988.532 1.31.094 2.098.129 5.719.129s4.408-.035 5.719-.129c1.31-.094 2.207-.247 2.988-.532a5.924 5.924 0 002.13-.978 5.924 5.924 0 00.978-2.13c.285-.781.438-1.678.532-2.988.094-1.31.129-2.098.129-5.719s-.035-4.408-.129-5.719c-.094-1.31-.247-2.207-.532-2.988a5.924 5.924 0 00-.978-2.13 5.924 5.924 0 00-2.13-.978c-.781-.285-1.678-.438-2.988-.532C16.425.035 15.638 0 12.017 0zm0 2.163c3.584 0 4.01.014 5.422.078 1.31.062 2.026.28 2.508.467a3.76 3.76 0 011.394.907 3.76 3.76 0 01.907 1.394c.187.482.405 1.198.467 2.508.064 1.412.078 1.838.078 5.422s-.014 4.01-.078 5.422c-.062 1.31-.28 2.026-.467 2.508a3.76 3.76 0 01-.907 1.394 3.76 3.76 0 01-1.394.907c-.482.187-1.198.405-2.508.467-1.412.064-1.838.078-5.422.078s-4.01-.014-5.422-.078c-1.31-.062-2.026-.28-2.508-.467a3.76 3.76 0 01-1.394-.907 3.76 3.76 0 01-.907-1.394c-.187-.482-.405-1.198-.467-2.508C2.177 16.027 2.163 15.601 2.163 12.017s.014-4.01.078-5.422c.062-1.31.28-2.026.467-2.508a3.76 3.76 0 011.394-.907 3.76 3.76 0 01.907-1.394c.482-.187 1.198-.405 2.508-.467 1.412-.064 1.838-.078 5.422-.078zm0 3.836a6.181 6.181 0 100 12.362 6.181 6.181 0 000-12.362zm0 10.196a4.015 4.015 0 110-8.03 4.015 4.015 0 010 8.03zm6.406-10.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="mb-8">
            <Image
              src={article.featuredImage.node.sourceUrl}
              alt={article.featuredImage.node.altText || article.title}
              width={article.featuredImage.node.mediaDetails.width}
              height={article.featuredImage.node.mediaDetails.height}
              className="w-full h-auto rounded-lg"
              priority
            />
          </div>
        )}
      </header>

      {/* Article Content */}
      <div
        className="prose prose-lg max-w-none mb-8"
        dangerouslySetInnerHTML={{ __html: article.content || '' }}
      />

      {/* Article Footer */}
      <footer className="border-t border-gray-200 pt-8">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Published on {formatDate(article.date)}
            {article.modified !== article.date && (
              <span className="ml-2">
                • Updated on {formatDate(article.modified)}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <span>Share:</span>
            <button className="text-blue-600 hover:text-blue-800">Facebook</button>
            <button className="text-blue-400 hover:text-blue-600">Twitter</button>
            <button className="text-red-600 hover:text-red-800">WhatsApp</button>
          </div>
        </div>

        {/* Tags */}
        {article.categories.nodes.length > 0 && (
          <div className="mt-4">
            <span className="text-sm text-gray-600 mr-2">Tags:</span>
            {article.categories.nodes.map((category) => (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="inline-block bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded mr-2 hover:bg-gray-200 transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </div>
        )}
      </footer>

      {/* Advertisement Placeholder */}
      <div className="bg-gray-200 h-32 flex items-center justify-center mt-8">
        <span className="text-gray-500">Advertisement</span>
      </div>
    </article>
  );
}