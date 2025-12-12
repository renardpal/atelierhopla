export type VisitorFunction = (value: any) => any;

function isPlainObject(value: any): value is Record<string, any> {
    return Object.prototype.toString.call(value) === '[object Object]';
}

export function deepMapObject(value: any, visitorFn: VisitorFunction): any {
    if (value === null || value === undefined) return value;

    if (Array.isArray(value)) {
        return value.map((e) => deepMapObject(e, visitorFn));
    }

    if (isPlainObject(value)) {
        const newObject: any = {};
        for (const [k, v] of Object.entries(value)) {
            newObject[k] = deepMapObject(v, visitorFn);
        }
        value = newObject;
    }

    return visitorFn(value);
}