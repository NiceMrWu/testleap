import { GetStaticProps, GetStaticPaths } from 'next';
import { serialize } from 'next-mdx-remote/serialize';
import type { MDXRemoteSerializeResult } from 'next-mdx-remote';
import rehypePrettyCode from 'rehype-pretty-code';
import { getAllSlugs, getPostBySlug, getRelatedPosts } from '@/lib/posts';
import { CATEGORIES, SITE, type CategorySlug } from '@/lib/constants';
import type { Post } from '@/lib/posts';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Sidebar from '@/components/layout/Sidebar';
import ArticleBody from '@/components/article/ArticleBody';
import RelatedPosts from '@/components/article/RelatedPosts';
import SEOHead from '@/components/common/SEOHead';
import Breadcrumb from '@/components/common/Breadcrumb';

interface PostPageProps {
  post: Post & { source: MDXRemoteSerializeResult };
  relatedPosts: Post[];
}

export default function PostPage({ post, relatedPosts }: PostPageProps) {
  const cat = CATEGORIES[post.category];
  const url = `${SITE.url}/${post.category}/${post.slug}`;

  return (
    <>
      <SEOHead
        title={post.frontMatter.title}
        description={post.frontMatter.excerpt}
        ogImage={post.frontMatter.cover}
        url={url}
      />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Breadcrumb
                items={[
                  { label: '首页', href: '/' },
                  { label: cat.name, href: `/${post.category}` },
                  { label: post.frontMatter.title },
                ]}
              />

              <h1 className="text-3xl font-bold text-gray-900 mb-3">
                {post.frontMatter.title}
              </h1>
              <div className="flex items-center gap-3 text-sm text-gray-400 mb-8">
                <span>{post.frontMatter.date}</span>
                <span>·</span>
                <span>{cat.name}</span>
                <span>·</span>
                <span>{post.readingTime}分钟阅读</span>
                {post.frontMatter.author && (
                  <>
                    <span>·</span>
                    <span>{post.frontMatter.author}</span>
                  </>
                )}
              </div>

              <ArticleBody source={post.source} />
              <RelatedPosts posts={relatedPosts} />
            </div>

            <div className="lg:col-span-1">
              <Sidebar relatedPosts={relatedPosts} />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const slugs = getAllSlugs();
  const paths = slugs.map(({ category, slug }) => ({
    params: { category, slug },
  }));
  return { paths, fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<PostPageProps> = async ({ params }) => {
  const category = params?.category as CategorySlug;
  const slug = params?.slug as string;

  const post = getPostBySlug(category, slug);
  if (!post) {
    return { notFound: true };
  }

  const source = await serialize(post.content, {
    mdxOptions: {
      rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]],
    },
    parseFrontmatter: false,
  });

  const relatedPosts = getRelatedPosts(post, 3);

  return {
    props: {
      post: { ...post, source },
      relatedPosts,
    },
    revalidate: 3600,
  };
};
