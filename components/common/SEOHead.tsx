import Head from 'next/head';
import { SITE } from '@/lib/constants';

interface SEOHeadProps {
  title: string;
  description?: string;
  ogImage?: string;
  url?: string;
  noIndex?: boolean;
}

export default function SEOHead({ title, description, ogImage, url, noIndex }: SEOHeadProps) {
  const fullTitle = `${title} | ${SITE.shortTitle}`;
  const desc = description || SITE.description;
  const img = ogImage || SITE.ogImage;
  const pageUrl = url || SITE.url;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noIndex && <meta name="robots" content="noindex" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={img} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.shortTitle} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />

      <link rel="canonical" href={pageUrl} />
    </Head>
  );
}
