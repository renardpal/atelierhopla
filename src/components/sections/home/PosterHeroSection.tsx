import { Link } from '@/components/atoms';
import { assetUrl } from '@/utils/asset-url';

export default function PosterHeroSection({ title, subtitle, image, actions = [] }) {
    const [firstWord, secondWord] = title;
    return (
        <section className="poster-hero" data-theme="colors-lime">
            <h1>
                <span>{firstWord}</span> <span>{secondWord}</span>
            </h1>
            <img src={assetUrl(image.url)} alt={image.altText} width="385" height="348" />
            <div className="poster-hero-text">
                <p>{subtitle}</p>
                <div className="home-actions">
                    {actions.map((action) => (
                        <Link key={action.url} href={action.url} className="home-button">
                            {action.label}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
