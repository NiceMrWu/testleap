import { useEffect } from 'react';

type AdPosition = 'top-banner' | 'in-content' | 'sidebar-top' | 'sidebar-bottom' | 'tool-bottom';

interface AdSlotProps {
  position: AdPosition;
  className?: string;
  children?: React.ReactNode;
}

function getAdProvider(): 'baidu' | 'adsense' {
  if (typeof window === 'undefined') return 'adsense';
  return navigator.language.startsWith('zh') ? 'baidu' : 'adsense';
}

export default function AdSlot({ position, className = '', children }: AdSlotProps) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    const provider = getAdProvider();
    if (provider === 'adsense') {
      try {
        const win = window as unknown as Record<string, unknown>;
        (win.adsbygoogle = (win.adsbygoogle as unknown[]) || []).push({});
      } catch {
        // AdSense not configured yet, silently ignore
      }
    }
  }, [position]);

  if (process.env.NODE_ENV !== 'production') {
    return (
      <div className={`${className} bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center`}>
        {children || <span className="text-gray-400 text-sm">广告位 ({position})</span>}
      </div>
    );
  }

  return (
    <div className={className}>
      <div data-ad-slot={position} />
    </div>
  );
}
