
import React from "react";
import { Play, Heart } from "lucide-react";

function SongCard({ song, onPlay, onLike }) {

  return (
    <div className="song-card">

      <div className="song-image">

        <img
          src={song.image || song.imageUrl}
          alt={song.title}
        />

        <div className="song-buttons">

          <button onClick={() => onPlay(song)}>
            <Play size={20} />
          </button>

          <button onClick={() => onLike(song.id)}>
            <Heart
              size={22}
              color={song.liked ? "red" : "white"}
              fill={song.liked ? "red" : "none"}
            />
          </button>

        </div>

      </div>

      <h3>{song.title}</h3>
      <p>{song.artist}</p>

    </div>
  );
}

export default SongCard;
