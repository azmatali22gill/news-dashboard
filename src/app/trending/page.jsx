'use client';
import { useState, useEffect } from 'react';

export default function TrendingPage() {
  const [trendingNews, setTrendingNews] = useState([]);

  const loadTrending = async () => {
    try {
      const res = await fetch('/api/news?q=trending');
      const data = await res.json();
      setTrendingNews(data);
    } catch (error) {
      console.error('Error fetching trending news:', error);
    }
  };

  useEffect(() => {
    loadTrending();
  }, []);

  return (
    <main>
      <h2>🔥 Trending News</h2>
      {trendingNews.length > 0 ? (
        trendingNews.map((item, index) => (
          <div key={index}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))
      ) : (
        <p>Loading trending news...</p>
      )}
    </main>
  );
}
