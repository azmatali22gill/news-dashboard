"use client";
import React from "react";
import "../styles/TrendingTopics.scss";

const topics = [
  "Technology",
  "AI",
  "Sports",
  "Politics",
  "Business",
  "Health",
  "Science",
  "Entertainment",
];

export default function TrendingTopics({ onSelect }) {
  return (
    <div className="trending-topics">
      <h2>🔥 Trending Topics</h2>
      <div className="topics-list">
        {topics.map((topic) => (
          <button key={topic} onClick={() => onSelect(topic)}>
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}
