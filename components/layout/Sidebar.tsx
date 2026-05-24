import { TOOLS } from '@/lib/tools';
import type { Post } from '@/lib/posts';
import AdSlot from '@/components/ads/AdSlot';
import Link from 'next/link';

interface SidebarProps {
  relatedPosts?: Post[];
}

export default function Sidebar({ relatedPosts = [] }: SidebarProps) {
  return (
    <aside className="space-y-6">
      {/* Popular tools */}
      <div className="bg-white rounded-xl shadow-sm p-5">
        <h3 className="font-bold text-gray-900 mb-3">🔥 热门工具</h3>
        <ul className="space-y-2">
          {TOOLS.slice(0, 5).map((tool) => (
            <li key={tool.slug}>
              <Link
                href={`/tools/${tool.slug}`}
                className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
              >
                <span>{tool.icon}</span>
                <span>{tool.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Ad slot 300x250 */}
      <AdSlot position="sidebar-top" className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-center min-h-[250px]">
        <span className="text-gray-300 text-sm">广告位</span>
      </AdSlot>

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">📖 相关推荐</h3>
          <ul className="space-y-3">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/${post.category}/${post.slug}`}
                  className="text-sm text-gray-600 hover:text-primary-600 transition-colors line-clamp-2"
                >
                  {post.frontMatter.title}
                </Link>
                <p className="text-xs text-gray-400 mt-0.5">
                  {post.frontMatter.date} · {post.readingTime}分钟
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Ad slot 160x600 */}
      <AdSlot position="sidebar-bottom" className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-center min-h-[600px]">
        <span className="text-gray-300 text-sm">广告位</span>
      </AdSlot>
    </aside>
  );
}
