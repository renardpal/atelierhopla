import { Link } from '@/components/atoms';
import ArrowRightIcon from '@/components/svgs/arrow-right';

export default function PrintPanelsSection({ title, items = [] }) {
    return (
        <section aria-label={title} className="print-panels" data-theme="colors-c">
            {items.map((item) => (
                <Link key={item.url} href={item.url} className="print-panel" data-theme={item.colors}>
                    <h2>
                        {item.title}
                        <ArrowRightIcon className="fill-current" />
                    </h2>
                    <p>{item.text}</p>
                    <ul>
                        {item.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                        ))}
                    </ul>
                </Link>
            ))}
        </section>
    );
}
