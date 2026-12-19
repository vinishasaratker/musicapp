
import React, { useRef, useState, useEffect } from "react";

import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, Repeat
} from "lucide-react";

function MusicPlayer({ currentSong, onNext, onPrevious }) {

  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);

  // Play selected song
  useEffect(() => {

    const audio = audioRef.current;

    if (!audio) return;

    if (!currentSong) {
      audio.pause();
      audio.removeAttribute("src");
      setIsPlaying(false);
      setProgress(0);
      setDuration(0);
      return;
    }

    audio.pause();

    audio.src = currentSong.audio || currentSong.audioUrl;

    audio.load();

    setProgress(0);
    setDuration(0);

    audio.play()
      .catch((error) => {
        console.log("Audio error:", error);
      });

  }, [currentSong]);

  // Volume control
  useEffect(() => {

    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }

  }, [volume]);

  // Play and pause
  const togglePlay = () => {

    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    if (audio.paused) {
      audio.play().catch((error) => {
        console.log("Playback error:", error);
      });
    } else {
      audio.pause();
    }

  };

  // Update song progress
  const updateProgress = () => {

    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
    }

  };

  // Seek song
  const handleSeek = (e) => {

    const audio = audioRef.current;

    if (audio) {
      audio.currentTime = Number(e.target.value);
      setProgress(Number(e.target.value));
    }

  };

  // Format time
  const formatTime = (time) => {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

  };

  return (

    <div className="music-player">

      <audio
        ref={audioRef}
        onTimeUpdate={updateProgress}
        onLoadedMetadata={() => {
          setDuration(audioRef.current.duration);
        }}
        onEnded={onNext}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="player-song">

        {currentSong ? (

          <>
            <img
              src={currentSong.image || currentSong.imageUrl}
              alt={currentSong.title}
            />

            <div>
              <h4>{currentSong.title}</h4>
              <p>{currentSong.artist}</p>
            </div>
          </>

        ) : (

          <div>
            <h4>No song selected</h4>
            <p>Choose a song to play</p>
          </div>

        )}

      </div>

      <div className="player-controls">

        <div className="control-buttons">

          <button title="Previous" onClick={onPrevious}>
            <SkipBack size={20} />
          </button>

          <button
            className="play-button"
            onClick={togglePlay}
            disabled={!currentSong}
          >
            {isPlaying
              ? <Pause fill="black" size={20} />
              : <Play fill="black" size={20} />
            }
          </button>

          <button title="Next" onClick={onNext}>
            <SkipForward size={20} />
          </button>

          <button title="Repeat">
            <Repeat size={18} />
          </button>

        </div>

        <div className="progress-area">

          <span>{formatTime(progress)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={Math.min(progress, duration || 0)}
            onChange={handleSeek}
          />

          <span>{formatTime(duration)}</span>

        </div>

      </div>

      <div className="volume-control">

        <Volume2 size={20} />

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />

      </div>

    </div>

  );

}

export default MusicPlayer;
