import { Link } from '@/components/atoms';

export default function StatementSection({ title, lead, text, action }) {
    return (
        <section className="statement" data-theme="colors-paper">
            <div className="home-inner">
                <h2>{title}</h2>
                <p className="statement-lead">{lead}</p>
                <div className="statement-more">
                    <p>{text}</p>
                    <Link href={action.url} className="home-link">
                        {action.label}
                    </Link>
                </div>
            </div>
        </section>
    );
}
