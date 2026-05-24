import { MDXRemote, type MDXRemoteSerializeResult } from 'next-mdx-remote';
import AdSlot from '@/components/ads/AdSlot';

interface ArticleBodyProps {
  source: MDXRemoteSerializeResult;
}

export default function ArticleBody({ source }: ArticleBodyProps) {
  const components = {
    AdBreak: () => (
      <div className="my-8">
        <AdSlot position="in-content" className="flex justify-center" />
      </div>
    ),
  };

  return (
    <div className="article-content">
      <AdSlot position="top-banner" className="mb-8 flex justify-center min-h-[90px]" />
      <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">
        <MDXRemote {...source} components={components} />
      </div>
    </div>
  );
}
