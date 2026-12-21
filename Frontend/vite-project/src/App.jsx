
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import LikedSongs from "./pages/LikedSongs";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Search from "./pages/Search";
import Library from "./pages/Library";
import Premium from "./pages/Premium";

import { getAllSongs, toggleLike } from "./services/songService";

function App() {

  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);

  // Fetch songs from MySQL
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

  // Play Song
  const playSong = (song) => {
    setCurrentSong(song);
  };

  // Like and Unlike Song
  const handleLike = async (id) => {
    try {
      const updatedSong = await toggleLike(id);

      setSongs((prevSongs) =>
        prevSongs.map((song) =>
          song.id === id
            ? {
                ...song,
                ...updatedSong,
                image: updatedSong.imageUrl,
                audio: updatedSong.audioUrl,
              }
            : song
        )
      );

    } catch (error) {
      console.log("Like error:", error);
    }
  };

  // Next Song
  const playNext = () => {
    if (!currentSong || songs.length === 0) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentSong(songs[nextIndex]);
  };

  // Previous Song
  const playPrevious = () => {
    if (!currentSong || songs.length === 0) return;

    const currentIndex = songs.findIndex(
      (song) => song.id === currentSong.id
    );

    const previousIndex =
      (currentIndex - 1 + songs.length) % songs.length;

    setCurrentSong(songs[previousIndex]);
  };

  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-area">

        <Navbar />

        <main className="content-area">

          <Routes>

            <Route
              path="/"
              element={
                <Home
                  songs={songs}
                  onPlay={playSong}
                  onLike={handleLike}
                />
              }
            />

            <Route
              path="/search"
              element={
                <Search
                  songs={songs}
                  onPlay={playSong}
                  onLike={handleLike}
                />
              }
            />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
            <Route
              path="/library"
              element={
                <Library
                  songs={songs}
                  onPlay={playSong}
                  onLike={handleLike}
                />
              }
            />


<Route
  path="/liked"
  element={
    <LikedSongs
      songs={songs}
      onPlay={playSong}
      onLike={handleLike}
    />
  }
/>
            <Route
              path="/premium"
              element={<Premium />}
            />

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
