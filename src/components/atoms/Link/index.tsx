import NextLink from 'next/link';
import * as React from 'react';

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function Link({ children, href, ...other }: LinkProps) {
    // Lien interne : navigation Next.js. Pour tout le reste (mailto, tel, sites externes) : balise <a>.
    if (/^\/(?!\/)/.test(href)) {
        return (
            <NextLink href={href} {...other}>
                {children}
            </NextLink>
        );
    }
    return (
        <a href={href} {...other}>
            {children}
        </a>
    );
}
