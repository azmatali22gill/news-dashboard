'use client';
import { useEffect, useState } from 'react';
import { fetchNews } from '../utils/fetchNews';
import '../styles/authorsSection.scss';

export default function AuthorsSection() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    const loadAuthors = async () => {
      const data = await fetchNews('business');
      const uniqueAuthors = Array.from(
        new Set(data.map((item) => item.author))
      ).filter(Boolean);
      setAuthors(uniqueAuthors.slice(0, 6));
    };
    loadAuthors();
  }, []);

  return (
    <section className="authors-section">
      <h2>👩‍💼 Top Authors</h2>
      <div className="author-grid">
        {authors.map((author, idx) => (
          <div key={idx} className="author-card">
            <img src={`https://i.pravatar.cc/100?img=${idx + 5}`} alt={author} />
            <h4>{author}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
