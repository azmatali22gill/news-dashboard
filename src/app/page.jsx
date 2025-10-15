'use client';
import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';

export default function HomePage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch news from our API route
  const loadNews = async (query = 'technology') => {
    try {
      setLoading(true);
      const res = await fetch(`/api/news?q=${query}`);
      const data = await res.json();
      console.log('✅ API Response:', data);

      // ✅ Fix: if API returns array directly
      if (Array.isArray(data)) {
        setArticles(data);
      } else if (Array.isArray(data.results)) {
        setArticles(data.results);
      } else {
        setArticles([]);
      }

      setLoading(false);
    } catch (err) {
      console.error('❌ Error fetching news:', err);
      setArticles([]);
      setLoading(false);
    }
  };

  const handleSearch = (query) => loadNews(query);

  useEffect(() => {
    loadNews();
  }, []);

  return (
    <main style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center' }}>📰 News Dashboard</h1>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading news...</p>
      ) : articles.length > 0 ? (
        <section
          className="news-grid"
          style={{
            display: 'grid',
            gap: '20px',
            marginTop: '20px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          }}
        >
          {articles.map((item, index) => (
            <div
              key={item.id || index}
              style={{
                background: '#fff',
                padding: '15px',
                borderRadius: '8px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              }}
            >
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#0070f3' }}
                >
                  Read more →
                </a>
              )}
            </div>
          ))}
        </section>
      ) : (
        <p style={{ textAlign: 'center' }}>No news found for your search.</p>
      )}
    </main>
  );
}
