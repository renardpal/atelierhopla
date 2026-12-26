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
                                {image.selected && <GreasePencilCircle />}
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

function GreasePencilCircle() {
    return (
        <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
            <path d="M212 17C120-6 14 20 9 96c-5 74 96 100 172 91 74-9 118-48 109-101C281 34 196 6 96 27" />
        </svg>
    );
}
