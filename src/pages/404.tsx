import Head from 'next/head';

import PageLayout from '@/components/layouts/PageLayout';
import { PageProps } from '@/types';
import { assetUrl } from '@/utils/asset-url';
import { globalProps } from '@/utils/content';

export default function NotFound(props: PageProps) {
    return (
        <>
            <Head>
                <title>Page introuvable - Hopla Lab</title>
                <meta name="robots" content="noindex" />
                <link rel="icon" href={assetUrl(props.global.site.favicon)} />
            </Head>
            <PageLayout {...props} />
        </>
    );
}

export function getStaticProps() {
    return {
        props: {
            type: 'PageLayout',
            sections: [
                {
                    type: 'HeroSection',
                    title: 'Page introuvable',
                    subtitle: 'Cette page n’existe pas ou a changé d’adresse.',
                    actions: [{ type: 'Button', label: 'Retour à l’accueil', url: '/' }]
                }
            ],
            global: globalProps()
        }
    };
}
