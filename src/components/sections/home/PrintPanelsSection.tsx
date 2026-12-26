import { Link } from '@/components/atoms';
import ArrowRightIcon from '@/components/svgs/arrow-right';
import { assetUrl } from '@/utils/asset-url';

export default function PrintPanelsSection({ title, items = [] }) {
    return (
        <section aria-label={title} className="print-panels">
            {items.map((item) => (
                <Link key={item.url} href={item.url} className="print-panel" data-theme={item.colors}>
                    <div className="print-panel-image">
                        <img src={assetUrl(item.image.url)} alt={item.image.altText} loading="lazy" />
                    </div>
                    <div className="print-panel-text">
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
                    </div>
                </Link>
            ))}
        </section>
    );
}
