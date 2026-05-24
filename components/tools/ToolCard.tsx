import Link from 'next/link';
import type { Tool } from '@/lib/tools';

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const href = tool.available ? `/tools/${tool.slug}` : '#';

  return (
    <Link
      href={href}
      className={`block bg-white rounded-xl shadow-sm p-5 transition-all ${
        tool.available
          ? 'hover:shadow-md hover:-translate-y-0.5'
          : 'opacity-60 cursor-default pointer-events-none'
      }`}
    >
      <div className="text-3xl mb-3">{tool.icon}</div>
      <h3 className="font-bold text-gray-900 mb-1">{tool.name}</h3>
      <p className="text-sm text-gray-500">{tool.description}</p>
      {!tool.available && (
        <span className="inline-block mt-2 text-xs bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">
          即将上线
        </span>
      )}
    </Link>
  );
}
