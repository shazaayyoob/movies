import React from "react";
import MovieCard from "./MovieCard";

const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi / Thriller",
    why: "Clever concept, layered storytelling, and unforgettable visuals."
  },
  {
    title: "The Shawshank Redemption",
    genre: "Drama",
    why: "Powerful characters, hope-driven story, and moving performances."
  },
  {
    title: "The Grand Budapest Hotel",
    genre: "Comedy / Drama",
    why: "Whimsical style, precise direction, and charming ensemble cast."
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi / Drama",
    why: "Ambitious scale, emotional story, and immersive score."
  }
];

export default function MoviesList() {
  return (
    <section className="movies card">
      <h2>My Top Picks</h2>
      <div className="movies-grid">
        {movies.map((m) => (
          <MovieCard key={m.title} movie={m} />
        ))}
      </div>

      <div className="preferences card">
        <h3>Movie Preferences</h3>
        <ul>
          <li><strong>Favorite genres:</strong> Sci-Fi, Drama, Comedy</li>
          <li><strong>Favorite director:</strong> Christopher Nolan</li>
          <li><strong>Watching habit:</strong> Weekly movie nights</li>
        </ul>
      </div>
    </section>
  );
}
