'use client';
import { useEffect, useState } from 'react';
import { fetchNews } from '../utils/fetchNews';
import '../styles/recentHeadlines.scss';

export default function RecentHeadlines() {
  const [headlines, setHeadlines] = useState([]);

  useEffect(() => {
    const loadHeadlines = async () => {
      const data = await fetchNews('general');
      setHeadlines(data.slice(0, 6));
    };
    loadHeadlines();
  }, []);

  return (
    <section className="recent-headlines">
      <h2>📰 Recent Headlines</h2>
      <ul>
        {headlines.map((item, idx) => (
          <li key={idx}>
            <a href={item.url} target="_blank">{item.title}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
