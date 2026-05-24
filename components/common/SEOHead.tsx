import Head from 'next/head';
import { SITE } from '@/lib/constants';

interface SEOHeadProps {
  title: string;
  description?: string;
  ogImage?: string | null;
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
      <title key="title">{fullTitle}</title>
      <meta key="description" name="description" content={desc} />
      {noIndex && <meta key="robots" name="robots" content="noindex" />}

      <meta key="og:title" property="og:title" content={fullTitle} />
      <meta key="og:description" property="og:description" content={desc} />
      <meta key="og:image" property="og:image" content={img} />
      <meta key="og:url" property="og:url" content={pageUrl} />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content={SITE.shortTitle} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={fullTitle} />
      <meta key="twitter:description" name="twitter:description" content={desc} />

      <link key="canonical" rel="canonical" href={pageUrl} />
    </Head>
  );
}
