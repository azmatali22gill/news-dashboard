'use client';
import { useEffect, useState } from 'react';
import { fetchNews } from '../utils/fetchNews';
import '../styles/trendingSection.scss';

export default function TrendingSection() {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const loadTrending = async () => {
      const data = await fetchNews('technology');
      setTrending(data.slice(0, 5)); // show top 5
    };
    loadTrending();
  }, []);

  return (
    <section className="trending-section">
      <h2>🔥 Trending Topics</h2>
      <div className="trending-list">
        {trending.map((item, idx) => (
          <div key={idx} className="trend-card">
            <img src={item.urlToImage || '/placeholder.jpg'} alt={item.title} />
            <div>
              <h4>{item.title}</h4>
              <p>{item.source.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
