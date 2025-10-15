'use client';
import { useState, useEffect } from 'react';

export default function AuthorsPage() {
  const [authors, setAuthors] = useState([]);

  const loadAuthors = async () => {
    try {
      const res = await fetch('/api/news?q=technology');
      const data = await res.json();
      const uniqueAuthors = [
        ...new Set(data.map(item => item.author || 'Unknown Author')),
      ];
      setAuthors(uniqueAuthors);
    } catch (error) {
      console.error('Error fetching authors:', error);
    }
  };

  useEffect(() => {
    loadAuthors();
  }, []);

  return (
    <main>
      <h2>🧑‍💻 Top Authors</h2>
      {authors.length > 0 ? (
        <ul>
          {authors.map((author, i) => (
            <li key={i}>{author}</li>
          ))}
        </ul>
      ) : (
        <p>Loading authors...</p>
      )}
    </main>
  );
}
