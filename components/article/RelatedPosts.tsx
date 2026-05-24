import Link from 'next/link';
import type { Post } from '@/lib/posts';

interface RelatedPostsProps {
  posts: Post[];
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <div className="mt-12 bg-white rounded-xl shadow-sm p-6">
      <h3 className="font-bold text-lg text-gray-900 mb-4">📖 相关推荐</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/${post.category}/${post.slug}`}
            className="block p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors"
          >
            <h4 className="font-medium text-gray-900 text-sm line-clamp-2 mb-1">
              {post.frontMatter.title}
            </h4>
            <p className="text-xs text-gray-400">
              {post.frontMatter.date} · {post.readingTime}分钟
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
