import Link from 'next/link';
import { SITE } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">{SITE.shortTitle}</h3>
            <p className="text-sm leading-relaxed">{SITE.description}</p>
          </div>
          <nav aria-label="快速链接">
            <h3 className="text-white font-bold mb-3">快速链接</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/quickstart" className="hover:text-white transition-colors">快速入门</Link></li>
              <li><Link href="/skills" className="hover:text-white transition-colors">技能提升</Link></li>
              <li><Link href="/automation" className="hover:text-white transition-colors">自动化进阶</Link></li>
              <li><Link href="/interview" className="hover:text-white transition-colors">面试题库</Link></li>
              <li><Link href="/tools" className="hover:text-white transition-colors">在线工具</Link></li>
            </ul>
          </nav>
          <nav aria-label="关于">
            <h3 className="text-white font-bold mb-3">关于</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">关于测跃</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} {SITE.shortTitle} · 从零基础到测试工程师，轻松跃迁</p>
          <p className="mt-1">
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
              备案号待申请
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
