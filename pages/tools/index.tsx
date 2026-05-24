import { TOOLS } from '@/lib/tools';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ToolCard from '@/components/tools/ToolCard';
import SEOHead from '@/components/common/SEOHead';
import Breadcrumb from '@/components/common/Breadcrumb';

export default function ToolsPage() {
  return (
    <>
      <SEOHead
        title="在线测试工具"
        description="免费在线测试工具集合：正则测试台、JSON数据模拟器、QPS计算器、XPath选择器练习场、测试用例生成器、测试报告模板。"
      />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-6xl mx-auto px-4 py-10 w-full">
          <Breadcrumb items={[{ label: '首页', href: '/' }, { label: '在线工具' }]} />

          <h1 className="text-3xl font-bold text-gray-900 mb-2">🛠️ 在线测试工具</h1>
          <p className="text-gray-500 mb-8">
            免费、轻量的测试垂直工具，无需注册即可使用。每个工具都附带详细教程。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TOOLS.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
