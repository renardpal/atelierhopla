export type VisitorFunction = (value: any) => any;

export function deepMapObject(value: any, visitorFn: VisitorFunction): any {
    // Protection contre null ou undefined
    if (value === null || value === undefined) return value;

    // Gestion des tableaux
    if (Array.isArray(value)) {
        return value.map((e) => deepMapObject(e, visitorFn));
    }

    // Gestion des objets (et pas null !)
    if (typeof value === 'object' && value !== null) {
        const newObject: any = {};
        for (const [k, v] of Object.entries(value)) {
            newObject[k] = deepMapObject(v, visitorFn);
        }
        value = newObject;
    }

    // Appel de la fonction visiteur
    return visitorFn(value);
}