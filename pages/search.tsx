import { useEffect, useRef } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/common/SEOHead';
import Breadcrumb from '@/components/common/Breadcrumb';

declare global {
  interface Window {
    PagefindUI: new (config: Record<string, unknown>) => void;
  }
}

export default function SearchPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = '/pagefind/pagefind-ui.js';
    script.onload = () => {
      if (containerRef.current && window.PagefindUI) {
        new window.PagefindUI({
          element: containerRef.current,
          baseUrl: '/pagefind/',
          showImages: false,
          showSubResults: true,
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <>
      <SEOHead title="搜索" noIndex />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-10 w-full">
          <Breadcrumb items={[{ label: '首页', href: '/' }, { label: '搜索' }]} />

          <h1 className="text-3xl font-bold text-gray-900 mb-6">🔍 搜索文章</h1>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <link href="/pagefind/pagefind-ui.css" rel="stylesheet" />
            <div ref={containerRef} id="search-container" />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
