import { Link } from '@/components/atoms';
import { assetUrl } from '@/utils/asset-url';

export default function PosterCtaSection({ title, text, action, image }) {
    return (
        <section className="poster-cta" data-theme="colors-lilac">
            <div className="home-inner">
                <h2>{title}</h2>
                <p>{text}</p>
                <Link href={action.url} className="home-button">
                    {action.label}
                </Link>
            </div>
            <img src={assetUrl(image)} alt="" loading="lazy" />
        </section>
    );
}
