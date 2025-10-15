import '../styles/newsCard.scss';

export default function NewsCard({ article }) {
  return (
    <div className="news-card">
      <img src={article.urlToImage || '/placeholder.jpg'} alt={article.title} />
      <div className="content">
        <h3>{article.title}</h3>
        <p>{article.description}</p>
        <a href={article.url} target="_blank">Read More</a>
      </div>
    </div>
  );
}
