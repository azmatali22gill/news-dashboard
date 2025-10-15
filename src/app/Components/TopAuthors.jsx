"use client";
import React from "react";
import "../styles/TopAuthors.scss"

const authors = [
  { name: "John Doe", articles: 120 },
  { name: "Emily Smith", articles: 98 },
  { name: "Michael Lee", articles: 85 },
  { name: "Sara Khan", articles: 74 },
];

export default function TopAuthors() {
  return (
    <div className="top-authors">
      <h2>🏆 Top Authors</h2>
      <ul>
        {authors.map((author) => (
          <li key={author.name}>
            <span>{author.name}</span>
            <small>{author.articles} articles</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
