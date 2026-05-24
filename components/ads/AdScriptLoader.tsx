import { useEffect } from 'react';

function getAdProvider(): 'baidu' | 'adsense' {
  if (typeof window === 'undefined') return 'adsense';
  return navigator.language.startsWith('zh') ? 'baidu' : 'adsense';
}

export default function AdScriptLoader() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;

    const provider = getAdProvider();

    if (provider === 'adsense') {
      const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
      if (!adsenseId) return;

      const script = document.createElement('script');
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`;
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
      };
    }

    if (provider === 'baidu') {
      const baiduId = process.env.NEXT_PUBLIC_BAIDU_UNION_ID;
      if (!baiduId) return;

      const script = document.createElement('script');
      script.src = `//cpro.baidustatic.com/cpro/ui/cm.js`;
      script.async = true;
      document.head.appendChild(script);

      return () => {
        document.head.removeChild(script);
      };
    }
  }, []);

  return null;
}
