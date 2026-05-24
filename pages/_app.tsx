import type { AppProps } from 'next/app';
import dynamic from 'next/dynamic';
import '@/styles/globals.css';

const AdScriptLoader = dynamic(() => import('@/components/ads/AdScriptLoader'), { ssr: false });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <AdScriptLoader />
      <Component {...pageProps} />
    </>
  );
}
