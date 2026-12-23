/** Bloc de contenu lu dans content/ : `type` indique le composant à utiliser. */
export type ContentObject = {
    type: string;
    [field: string]: any;
};

export type PageProps = ContentObject & {
    global: {
        site: ContentObject;
        theme: ContentObject;
    };
};
