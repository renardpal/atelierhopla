import type { AppProps } from 'next/app';

import { generateGlobalCssVariables } from '@/utils/theme-style-utils';
import '../css/main.css';
import '../css/home.css';

export default function MyApp({ Component, pageProps }: AppProps) {
    // La page d'erreur 500 générée par Next.js n'a pas de contenu, donc pas de thème.
    const theme = pageProps.global?.theme;

    return (
        <>
            <style jsx global>{`
                :root {
                    ${theme ? generateGlobalCssVariables(theme) : ''}
                }
            `}</style>
            <Component {...pageProps} />
        </>
    );
}
