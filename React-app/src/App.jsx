import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Hello from "./components/Hello";
import Welcome from "./components/Welcome.jsx";
import ProfileCard from "./components/ProfileCard";
import FruitList from "./components/FruitList.jsx";
import Page from "./components/Page.jsx";
import Badge from "./components/Badge.jsx";
import MovieCard from "./components/MoiveCard.jsx";

function App() {
  const [count, setCount] = useState(0);

  const movies = [
    { title: "Saiyaara", year: 2025, rating: 9.2 },
    { title: "Bahuballi", year: 2010, rating: 8.2 },
    { title: "Bahuballi2", year: 2012, rating: 8.5 },
    { title: "Dangal", year: 2005, rating: 9.5 },
  ];

  return (
    <>
      <div>
        <h1>Movie List</h1>
        {movies.map((movie, index) => (
          <MovieCard key={index} {...movie} />
        ))}
      </div>

      <div>
        <h1>Badge Exaample</h1>
        <Badge text="React" />
        <Badge text="JavaScript" />
        <Badge text="Vite" />
      </div>
      <div>
        <h1>App Component</h1>
        <Page />
      </div>
      <br />
      <div>
        <FruitList />
      </div>
      <br />
      <h1>Profile Cards</h1>

      <ProfileCard
        name="Aavej Pirjade"
        role="Frontend Developer"
        isVerified={true}
      />

      <ProfileCard
        name="Rahul Sharma"
        role="Backend Developer"
        isVerified={false}
      />

      <ProfileCard name="Aman Patel" role="UI/UX Designer" isVerified={true} />

      <div>
        <Hello />
      </div>
      <Welcome />
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 10)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
