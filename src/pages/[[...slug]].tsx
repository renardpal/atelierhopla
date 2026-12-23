import Head from 'next/head';

import PageLayout from '@/components/layouts/PageLayout';
import { PageProps } from '@/types';
import { assetUrl } from '@/utils/asset-url';
import { allUrlPaths, pageProps } from '@/utils/content';

export default function Page(props: PageProps) {
    const { global, metaTitle, title, metaDescription } = props;
    const { site } = global;
    const pageTitle = metaTitle ?? `${title} - ${site.titleSuffix}`;

    return (
        <>
            <Head>
                <title>{pageTitle}</title>
                <meta property="og:title" content={pageTitle} />
                <meta property="og:locale" content="fr_FR" />
                {metaDescription && <meta name="description" content={metaDescription} />}
                {metaDescription && <meta property="og:description" content={metaDescription} />}
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href={assetUrl(site.favicon)} />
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
