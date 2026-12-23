import Head from 'next/head';

import PageLayout from '@/components/layouts/PageLayout';
import { PageProps } from '@/types';
import { assetUrl } from '@/utils/asset-url';
import { allUrlPaths, pageProps } from '@/utils/content';
import { absoluteUrl, structuredData } from '@/utils/seo';

export default function Page(props: PageProps) {
    const { global, metaTitle, title, metaDescription, noindex, shareImage, urlPath } = props;
    const { site } = global;
    const pageTitle = metaTitle ?? `${title} - ${site.titleSuffix}`;
    const url = absoluteUrl(urlPath);
    const image = absoluteUrl(shareImage ?? site.shareImage);

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                {noindex ? <meta name="robots" content="noindex, follow" /> : <link rel="canonical" href={url} />}
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content={site.business.name} />
                <meta property="og:url" content={url} />
                <meta property="og:image" content={image} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:locale" content="fr_FR" />
                {metaDescription && <meta name="description" content={metaDescription} />}
                {metaDescription && <meta property="og:description" content={metaDescription} />}
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href={assetUrl(site.favicon)} />
                {!noindex && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{
                            __html: JSON.stringify(structuredData(props)).replace(/</g, '\\u003c')
                        }}
                    />
                )}
            </Head>
            <PageLayout {...props} />
        </>
    );
}

export function getStaticPaths() {
    return { paths: allUrlPaths(), fallback: false };
}

export function getStaticProps({ params }) {
    return { props: pageProps('/' + (params.slug || []).join('/')) };
}
