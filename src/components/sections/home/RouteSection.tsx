import { Link } from '@/components/atoms';

export default function RouteSection({ title, stops, durations, text, actions = [] }) {
    return (
        <section className="route" data-theme="colors-olive">
            <div className="home-inner">
                <h2>{title}</h2>
                <ol>
                    {stops.map((stop, index) => (
                        <li key={stop}>
                            <strong>{stop}</strong>
                            {durations[index] && <span>{durations[index]}</span>}
                        </li>
                    ))}
                </ol>
                <div className="route-text">
                    <p>{text}</p>
                    <div className="home-actions">
                        {actions.map((action) => (
                            <Link key={action.url} href={action.url} className="home-link">
                                {action.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
