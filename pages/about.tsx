import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/common/SEOHead';
import Breadcrumb from '@/components/common/Breadcrumb';

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="关于测跃"
        description="测跃 - 从零基础到测试工程师的免费学习平台，提供软件测试教程、在线工具和面试题库。"
      />

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-10 w-full">
          <Breadcrumb items={[{ label: '首页', href: '/' }, { label: '关于' }]} />

          <h1 className="text-3xl font-bold text-gray-900 mb-6">关于测跃</h1>

          <div className="bg-white rounded-xl shadow-sm p-8 space-y-5 text-gray-700 leading-relaxed">
            <p>
              <strong className="text-gray-900">测跃（TestLeap）</strong>是一个面向软件测试新人的免费学习平台。
            </p>
            <p>
              我们的使命是帮助应届毕业生和IT新人，从零基础系统化地学习软件测试知识与技能，
              顺利通过面试，找到理想工作。
            </p>
            <p>
              所有教程永久免费。我们通过页面广告获得收入来维持网站运营，
              不向用户收取任何费用。
            </p>

            <h2 className="text-xl font-bold text-gray-900 mt-8">📬 联系我们</h2>
            <p>
              合作、建议或问题反馈，请发送邮件至：<a href="mailto:hello@testleap.cn" className="text-primary-600 hover:underline">hello@testleap.cn</a>
            </p>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
