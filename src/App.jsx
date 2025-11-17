import React from "react";
import Header from "./components/Header";
import Intro from "./components/Intro";
import MoviesList from "./components/MoviesList";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <Intro />
        <MoviesList />
      </main>
      <footer className="footer">
        <p>Built with ❤️ using React + Vite</p>
      </footer>
    </div>
  );
}
