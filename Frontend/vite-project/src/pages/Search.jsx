
import React, { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import SongCard from "../components/SongCard";

function Search({ songs = [], onPlay, onLike }) {

  const [query, setQuery] = useState("");

  const filteredSongs = songs.filter((song) => {

    return (
      song.title?.toLowerCase().includes(query.toLowerCase()) ||
      song.artist?.toLowerCase().includes(query.toLowerCase()) ||
      song.album?.toLowerCase().includes(query.toLowerCase())
    );

  });

  return (
    <div className="page-content">

      <h1 className="page-title">Search Music</h1>

      <div className="search-input">

        <SearchIcon size={22} />

        <input
          type="text"
          placeholder="Search songs, artists, albums..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

      </div>

      <h2 className="search-heading">
        {query ? "Search Results" : "Explore Music"}
      </h2>

      {filteredSongs.length > 0 ? (

        <div className="song-grid">

          {filteredSongs.map((song) => (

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
          No songs found. Try another search.
        </p>

      )}

    </div>
  );
}

export default Search;
