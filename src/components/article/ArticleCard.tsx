// src/components/article/ArticleCard.tsx
import Link from 'next/link';
import Image from 'next/image';
import { WordPressPost } from '@/types';
import { formatDate, getArticlePath, truncateText } from '@/lib/utils';

interface ArticleCardProps {
  article: WordPressPost;
  size?: 'small' | 'medium' | 'large';
  showExcerpt?: boolean;
  showAuthor?: boolean;
  showCategory?: boolean;
}

export function ArticleCard({
  article,
  size = 'medium',
  showExcerpt = true,
  showAuthor = true,
  showCategory = true
}: ArticleCardProps) {
  const articlePath = getArticlePath(article);

  const sizeClasses = {
    small: 'flex space-x-4',
    medium: 'block',
    large: 'block'
  };

  const imageSizes = {
    small: { width: 150, height: 100 },
    medium: { width: 400, height: 250 },
    large: { width: 600, height: 400 }
  };

  return (
    <article className={`article-card article-card--${size} bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden`}>
      <Link href={articlePath} className="block">
        {article.featuredImage && (
          <div className="relative overflow-hidden">
            <Image
              src={article.featuredImage.node.sourceUrl}
              alt={article.featuredImage.node.altText || article.title}
              width={imageSizes[size].width}
              height={imageSizes[size].height}
              className="w-full h-auto object-cover transition-transform duration-200 hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        <div className="p-4">
          {showCategory && article.categories.nodes.length > 0 && (
            <div className="flex items-center space-x-2 text-sm text-red-600 mb-2">
              {article.categories.nodes.slice(0, 2).map((category) => (
                <Link
                  key={category.slug}
                  href={`/${category.slug}`}
                  className="hover:text-red-800 transition-colors"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          )}

          <h2 className={`font-bold text-gray-900 hover:text-red-600 transition-colors leading-tight ${
            size === 'small' ? 'text-lg' : size === 'medium' ? 'text-xl' : 'text-2xl'
          }`}>
            {article.title}
          </h2>

          {showExcerpt && article.excerpt && (
            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
              {truncateText(article.excerpt, size === 'small' ? 100 : 150)}
            </p>
          )}

          <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
            {showAuthor && (
              <span>By {article.author.node.name}</span>
            )}
            <time dateTime={article.date}>
              {formatDate(article.date)}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}