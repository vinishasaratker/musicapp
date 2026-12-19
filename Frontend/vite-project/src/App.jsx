import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Library from "./pages/Library";
import Premium from "./pages/Premium";

import { getAllSongs } from "./services/songService";

function App() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  // Fetch songs from MySQL database
  useEffect(() => {
    getAllSongs()
      .then((data) => {
        const formattedSongs = data.map((song) => ({
          ...song,
          image: song.imageUrl,
          audio: song.audioUrl,
        }));
        setSongs(formattedSongs);
      })
      .catch((error) => {
        console.log("Songs fetching error:", error);
      });
  }, []);

  const playSong = (song) => {
    setCurrentSong(song);
  };

  const playNext = () => {
    if (!currentSong || songs.length === 0) return;

    const currentIndex = songs.findIndex((song) => song.id === currentSong.id);
    const nextIndex = (currentIndex + 1) % songs.length;

    setCurrentSong(songs[nextIndex]);
  };

  const playPrevious = () => {
    if (!currentSong || songs.length === 0) return;

    const currentIndex = songs.findIndex((song) => song.id === currentSong.id);
    const previousIndex = (currentIndex - 1 + songs.length) % songs.length;

    setCurrentSong(songs[previousIndex]);
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Navbar />

        <main className="content-area">
          <Routes>
            <Route path="/" element={<Home songs={songs} onPlay={playSong} />} />
            <Route path="/search" element={<Search songs={songs} onPlay={playSong} />} />
            <Route path="/library" element={<Library songs={songs} onPlay={playSong} />} />
            <Route path="/premium" element={<Premium />} />
          </Routes>
        </main>
      </div>

      <MusicPlayer
        currentSong={currentSong}
        onNext={playNext}
        onPrevious={playPrevious}
      />
    </div>
  );
}

export default App;