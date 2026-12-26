import dynamic from 'next/dynamic';
import { ComponentType } from 'react';
import { ContentObject } from '@/types';

/**
 * Rend le composant qui correspond au champ `type` d'un bloc de contenu (voir content/pages).
 */

export const DynamicComponent: React.FC<ContentObject> = (props) => {
    const modelName = props.type;

    // Resolve component by content type
    if (!modelName) {
        throw new Error(`Object does not have a 'type' property: ${JSON.stringify(props, null, 2)}`);
    }

    let Component = components[modelName] as ComponentType<any>;
    if (!Component) {
        throw new Error(`No component matches type: '${modelName}'`);
    }

    return <Component {...props} />;
};

const components = {
    CheckboxFormControl: dynamic(() => import('./molecules/FormBlock/CheckboxFormControl')),
    ContactSection: dynamic(() => import('./sections/ContactSection')),
    ContactSheetSection: dynamic(() => import('./sections/home/ContactSheetSection')),
    CtaSection: dynamic(() => import('./sections/CtaSection')),
    DividerSection: dynamic(() => import('./sections/DividerSection')),
    EmailFormControl: dynamic(() => import('./molecules/FormBlock/EmailFormControl')),
    FeaturedItem: dynamic(() => import('./sections/FeaturedItemsSection/FeaturedItem')),
    FeaturedItemsSection: dynamic(() => import('./sections/FeaturedItemsSection')),
    FormBlock: dynamic(() => import('./molecules/FormBlock')),
    HeroSection: dynamic(() => import('./sections/HeroSection')),
    ImageBlock: dynamic(() => import('./molecules/ImageBlock')),
    MediaGallerySection: dynamic(() => import('./sections/MediaGallerySection')),
    PosterCtaSection: dynamic(() => import('./sections/home/PosterCtaSection')),
    PosterHeroSection: dynamic(() => import('./sections/home/PosterHeroSection')),
    PrintPanelsSection: dynamic(() => import('./sections/home/PrintPanelsSection')),
    RouteSection: dynamic(() => import('./sections/home/RouteSection')),
    SelectFormControl: dynamic(() => import('./molecules/FormBlock/SelectFormControl')),
    StatementSection: dynamic(() => import('./sections/home/StatementSection')),
    TextareaFormControl: dynamic(() => import('./molecules/FormBlock/TextareaFormControl')),
    TextFormControl: dynamic(() => import('./molecules/FormBlock/TextFormControl')),
    TextSection: dynamic(() => import('./sections/TextSection'))
};
