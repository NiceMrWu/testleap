import { GetStaticProps } from 'next';
import { getAllPosts } from '@/lib/posts';
import { TOOLS } from '@/lib/tools';
import { SITE } from '@/lib/constants';
import type { Post } from '@/lib/posts';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import ArticleCard from '@/components/article/ArticleCard';
import ToolCard from '@/components/tools/ToolCard';
import SEOHead from '@/components/common/SEOHead';
import Link from 'next/link';

interface HomeProps {
  posts: Post[];
}

export default function Home({ posts }: HomeProps) {
  const latestPosts = posts.slice(0, 8);
  const featuredTools = TOOLS.slice(0, 4);

  return (
    <>
      <SEOHead title={SITE.title} description={SITE.description} />

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero */}
        <section className="bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 text-white">
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              从零基础到测试工程师，轻松跃迁
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl">
              免费提供系统化软件测试教程、实用在线工具、面试题库，助你快速进入测试行业。
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/quickstart"
                className="inline-flex items-center px-6 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                开始学习 →
              </Link>
              <Link
                href="/tools"
                className="inline-flex items-center px-6 py-3 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-colors"
              >
                常用工具
              </Link>
              <Link
                href="/interview"
                className="inline-flex items-center px-6 py-3 bg-white/20 text-white font-semibold rounded-lg hover:bg-white/30 transition-colors"
              >
                面试题库
              </Link>
            </div>
          </div>
        </section>

        <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: article list */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">📝 最新文章</h2>
                <Link href="/quickstart" className="text-sm text-primary-600 hover:text-primary-700">
                  查看全部 →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {latestPosts.map((post) => (
                  <ArticleCard key={`${post.category}/${post.slug}`} post={post} />
                ))}
              </div>

              {/* Tools preview */}
              <div className="mt-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">🛠️ 在线工具</h2>
                  <Link href="/tools" className="text-sm text-primary-600 hover:text-primary-700">
                    查看全部 →
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {featuredTools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: sidebar */}
            <div className="lg:col-span-1">
              <Sidebar relatedPosts={posts.slice(0, 4)} />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const posts = getAllPosts();
  return { props: { posts }, revalidate: 3600 };
};
