import Card from './Card.jsx'

export default function CardGrid({ items, compact=false }) {
    const cls = compact ? 'news-grid news-grid--compact' : 'news-grid'
    return (
        <section className="news-section">
            <h2 className="main__title">Останні новини</h2>
            <div className={cls}>
                {items.map(it => <Card key={it.id} item={it} />)}
            </div>
        </section>
    )
}