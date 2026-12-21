
import React from "react";
import { Library as LibraryIcon } from "lucide-react";
import SongCard from "../components/SongCard";

function Library({ songs = [], onPlay, onLike }) {

  return (
    <div className="page-content">

      <h1 className="page-title">
        <LibraryIcon size={30} />
        Your Library
      </h1>

      <p className="page-subtitle">
        Your favourite music in one place.
      </p>

      <div className="library-tabs">
        <button className="active-tab">All</button>
        <button>Songs</button>
        <button>Playlists</button>
      </div>

      {songs.length > 0 ? (

        <div className="song-grid">

          {songs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              onLike={onLike}
            />
          ))}

        </div>

      ) : (

        <p className="empty-message">
          No songs available in your library.
        </p>

      )}

    </div>
  );
}

export default Library;
