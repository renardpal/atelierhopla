import * as React from 'react';

import Footer from '@/components/sections/Footer';
import Header from '@/components/sections/Header';
import { PageProps } from '@/types';

export default function BaseLayout({ global, children }: React.PropsWithChildren<PageProps>) {
    const { site } = global;

    return (
        <div className="flex flex-col grow">
            <div data-theme="colors-c">
                <Header {...site.header} />
            </div>
            <main id="main" className="relative grow">
                {children}
            </main>
            <Footer {...site.footer} />
        </div>
    );
}
