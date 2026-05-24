import { GetStaticProps, GetStaticPaths } from 'next';
import { getPostsByCategory } from '@/lib/posts';
import { CATEGORIES, type CategorySlug } from '@/lib/constants';
import type { Post } from '@/lib/posts';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ArticleCard from '@/components/article/ArticleCard';
import SEOHead from '@/components/common/SEOHead';
import Breadcrumb from '@/components/common/Breadcrumb';

interface CategoryPageProps {
  category: CategorySlug;
  posts: Post[];
}

export default function CategoryPage({ category, posts }: CategoryPageProps) {
  const cat = CATEGORIES[category];
  if (!cat) return null;

  return (
    <>
      <SEOHead
        title={cat.name}
        description={cat.description}
      />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
          <Breadcrumb items={[{ label: '首页', href: '/' }, { label: cat.name }]} />

          <h1 className="text-3xl font-bold text-gray-900 mb-2">{cat.name}</h1>
          <p className="text-gray-500 mb-8">{cat.description}</p>

          {posts.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg">文章正在赶来中...</p>
              <p className="text-sm mt-2">我们的作者正在努力创作，请稍后再来。</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {posts.map((post) => (
                <ArticleCard key={post.slug} post={post} />
              ))}
            </div>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(CATEGORIES).map((cat) => ({
    params: { category: cat },
  }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<CategoryPageProps> = async ({ params }) => {
  const category = params?.category as CategorySlug;
  if (!CATEGORIES[category]) {
    return { notFound: true };
  }
  const posts = getPostsByCategory(category);
  return { props: { category, posts }, revalidate: 3600 };
};
