import Link from 'next/link';
import { CATEGORIES } from '@/lib/constants';
import type { Post } from '@/lib/posts';

interface ArticleCardProps {
  post: Post;
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const category = CATEGORIES[post.category];

  return (
    <article className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      <Link href={`/${post.category}/${post.slug}`} className="block p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-primary-50 text-primary-700">
            {category.name}
          </span>
          <span className="text-xs text-gray-400">{post.frontMatter.date}</span>
          <span className="text-xs text-gray-400">{post.readingTime}分钟阅读</span>
        </div>
        <h2 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {post.frontMatter.title}
        </h2>
        <p className="text-sm text-gray-500 line-clamp-2">
          {post.frontMatter.excerpt}
        </p>
        {post.frontMatter.tags.length > 0 && (
          <div className="flex gap-1 mt-3 flex-wrap">
            {post.frontMatter.tags.map((tag) => (
              <span key={tag} className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </Link>
    </article>
  );
}
