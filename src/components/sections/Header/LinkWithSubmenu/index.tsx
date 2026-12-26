import classNames from 'classnames';
import { useRouter } from 'next/router';
import * as React from 'react';
import { useEffect, useId, useRef, useState } from 'react';

import ChevronRightIcon from '@/components/svgs/chevron-right';
import { useAriaCurrent } from '@/utils/use-aria-current';
import HeaderLink from '../HeaderLink';

/**
 * Lien du menu avec un sous-menu. Le lien mène toujours à sa page.
 * Le sous-menu s'ouvre au survol, ou avec le bouton au clavier et sur écran tactile.
 */
export default function LinkWithSubmenu({ links, ...link }) {
    const [isOpen, setIsOpen] = useState(false);
    const isHovered = useRef(false);
    const button = useRef<HTMLButtonElement>(null);
    const submenuId = useId();
    const isCurrent = Boolean(useAriaCurrent(link.url));
    // Le lien et son bouton changent de couleur ensemble.
    const highlight = { 'bg-inverse text-inverse': isCurrent || isOpen };
    const router = useRouter();

    useEffect(() => {
        const close = () => setIsOpen(false);
        router.events.on('routeChangeComplete', close);
        return () => router.events.off('routeChangeComplete', close);
    }, [router.events]);

    function handleHover(event: React.PointerEvent, hovered: boolean) {
        if (event.pointerType !== 'mouse') return;
        isHovered.current = hovered;
        setIsOpen(hovered);
    }

    function handleKeyDown(event: React.KeyboardEvent) {
        if (event.key === 'Escape' && isOpen) {
            setIsOpen(false);
            button.current?.focus();
        }
    }

    function handleBlur(event: React.FocusEvent<HTMLLIElement>) {
        if (!isHovered.current && !event.currentTarget.contains(event.relatedTarget)) {
            setIsOpen(false);
        }
    }

    return (
        <li
            className="relative inline-flex items-stretch"
            onPointerEnter={(event) => handleHover(event, true)}
            onPointerLeave={(event) => handleHover(event, false)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
        >
            <HeaderLink {...link} className={classNames('py-4 pl-4 pr-2', highlight)} />
            <button
                ref={button}
                type="button"
                aria-label={`Sous-menu ${link.label}`}
                aria-expanded={isOpen}
                aria-controls={submenuId}
                className={classNames('pl-1 pr-3 cursor-pointer', highlight)}
                // À la souris, le survol a déjà ouvert le sous-menu : le clic ne doit pas le refermer.
                onClick={() => setIsOpen(isHovered.current || !isOpen)}
            >
                <ChevronRightIcon
                    className={classNames('fill-current h-icon w-icon transition-transform', {
                        'rotate-90': !isOpen,
                        '-rotate-90': isOpen
                    })}
                />
            </button>
            <ul
                id={submenuId}
                className={classNames(
                    'absolute top-full -left-px min-w-[calc(100%+2px)] border border-current divide-y divide-current bg-main',
                    isOpen ? 'block' : 'hidden'
                )}
            >
                {links.map((subLink) => (
                    <li key={subLink.url}>
                        <HeaderLink {...subLink} className="justify-start w-full p-4 whitespace-nowrap link-fill" />
                    </li>
                ))}
            </ul>
        </li>
    );
}
