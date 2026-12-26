import classNames from 'classnames';
import Markdown from 'markdown-to-jsx';
import * as React from 'react';

import { DynamicComponent } from '@/components/components-registry';
import { mapStylesToClassNames as mapStyles } from '@/utils/map-styles-to-class-names';

/** Le site est statique : le formulaire prépare un email dans la messagerie du visiteur. */
export default function FormBlock(props) {
    const { elementId, className, fields = [], submitLabel, recipient, subject, confirmation, styles = {} } = props;
    const [isPrepared, setIsPrepared] = React.useState(false);

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const body = fields
            .filter((field) => data.get(field.name))
            .map((field) => `${field.label} : ${data.get(field.name)}`)
            .join('\r\n');
        window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setIsPrepared(true);
    }

    return (
        <form className={className} name={elementId} id={elementId} onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">
                {fields.map((field, index) => (
                    <DynamicComponent key={index} {...field} />
                ))}
            </div>
            <div className={classNames('mt-8', mapStyles({ textAlign: styles.self?.textAlign ?? 'left' }))}>
                <button
                    type="submit"
                    className="inline-flex items-center justify-center px-5 py-4 text-lg font-medium transition border-2 cursor-pointer border-current bg-inverse text-inverse hover:bg-transparent hover:text-main"
                >
                    {submitLabel}
                </button>
            </div>
            {isPrepared && (
                <div role="status" className="mt-6 prose sm:prose-lg max-w-none">
                    <Markdown>{confirmation}</Markdown>
                </div>
            )}
        </form>
    );
}
