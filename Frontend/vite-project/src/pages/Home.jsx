
import React from "react";
import { Play } from "lucide-react";
import SongCard from "../components/SongCard";

function Home({ songs, onPlay, onLike }) {

  return (
    <div className="page-content">

      <section className="welcome-banner">

        <div>
          <span className="banner-label">
            YOUR MUSIC WORLD
          </span>

          <h1>Feel the Music.</h1>

          <h1>Live the Moment.</h1>

          <p>
            Discover your favourite songs and enjoy every beat.
          </p>

          <button
            className="banner-btn"
            onClick={() => songs.length > 0 && onPlay(songs[0])}
            disabled={songs.length === 0}
          >
            <Play fill="black" size={18} />
            Play Music
          </button>
        </div>

      </section>

      <section className="music-section">

        <div className="section-heading">
          <h2>Trending Songs</h2>
          <span>Explore all</span>
        </div>

        <div className="song-grid">

          {songs.slice(0, 4).map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              onLike={onLike}
            />
          ))}

        </div>

      </section>

      <section className="music-section">

        <div className="section-heading">
          <h2>Popular Music</h2>
          <span>Made for you</span>
        </div>

        <div className="song-grid">

          {songs.slice(4, 8).map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              onLike={onLike}
            />
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;
