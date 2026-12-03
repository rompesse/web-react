export default function Card({ item }) {
    return (
        <article className="news-card">
            <img className="news-card__media" src={item.img} alt="" loading="lazy" />
            <div className="news-card__body">
                <h3 className="news-card__title">{item.title}</h3>
                <p className="news-card__excerpt">{item.excerpt}</p>
            </div>
            <div className="news-card__meta">
                <time className="news-card__date" dateTime={item.date}>
                    {new Date(item.date).toLocaleDateString('uk-UA')}
                </time>
                <a className="news-card__btn" href="#">Читати далі</a>
            </div>
        </article>
    )
}