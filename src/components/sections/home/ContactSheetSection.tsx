import { Link } from '@/components/atoms';
import { assetUrl } from '@/utils/asset-url';

/** Planche-contact : les images se suivent comme les vues d'un film. */
export default function ContactSheetSection({ title, text, action, images = [] }) {
    return (
        <section className="contact-sheet">
            <div className="home-inner contact-sheet-head">
                <h2>{title}</h2>
                <div>
                    <p>{text}</p>
                    <Link href={action.url} className="home-link">
                        {action.label}
                    </Link>
                </div>
            </div>
            <ul>
                {images.map((image, index) => (
                    <li key={image.url}>
                        <figure>
                            <div className="contact-sheet-frame">
                                <img src={assetUrl(image.url)} alt={image.caption} loading="lazy" />
                            </div>
                            <figcaption>
                                <span aria-hidden="true">{index + 1}</span> {image.caption}
                            </figcaption>
                        </figure>
                    </li>
                ))}
            </ul>
        </section>
    );
}
