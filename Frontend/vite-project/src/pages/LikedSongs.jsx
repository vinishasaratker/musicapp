
import React from "react";
import SongCard from "../components/SongCard";

function LikedSongs({ songs, onPlay, onLike }) {

  const likedSongs = songs.filter((song) => song.liked === true);

  return (
    <div className="liked-page">

      <h1>❤️ Liked Songs</h1>
      <p>Your favourite songs in one place</p>

      {likedSongs.length === 0 ? (
        <h3>No liked songs yet!</h3>
      ) : (
        <div className="song-grid">
          {likedSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              onPlay={onPlay}
              onLike={onLike}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default LikedSongs;
