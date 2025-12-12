export type VisitorFunction = (value: any) => any;

export function deepMapObject(value: any, visitorFn: VisitorFunction) {
    // Protection contre null / undefined
    if (value === null || value === undefined) return value;

    if (Array.isArray(value)) {
        value = value.map((e) => deepMapObject(e, visitorFn));
    } else if (typeof value === 'object') {
        const newObject: any = {};
        for (const [k, v] of Object.entries(value)) {
            newObject[k] = deepMapObject(v, visitorFn);
        }
        value = newObject;
    }

    return visitorFn(value);
}