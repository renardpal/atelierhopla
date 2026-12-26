import * as React from 'react';

import { BackgroundImage } from '@/components/atoms';
import Footer from '@/components/sections/Footer';
import Header from '@/components/sections/Header';
import { PageProps } from '@/types';

export default function BaseLayout({
    global,
    backgroundImage,
    headerColors,
    children
}: React.PropsWithChildren<PageProps>) {
    const { site } = global;

    return (
        <div className="flex flex-col grow">
            {backgroundImage && <BackgroundImage {...backgroundImage} />}
            {/* Fond de couleur derrière le menu, réglé page par page avec `headerColors` */}
            <div data-theme={headerColors}>
                <Header {...site.header} />
            </div>
            <main id="main" className="relative grow">
                {children}
            </main>
            <Footer {...site.footer} />
        </div>
    );
}
