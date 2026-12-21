
import React from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-router-dom";

import {
  Music2,
  Home,
  Search,
  Library,
  Crown,
  Plus,
  Heart
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        <Music2 size={30} color="#1ed760" />
        <h2>TuneWave</h2>
      </div>

      <nav className="sidebar-menu">

        <NavLink to="/" className="nav-item">
          <Home size={21} />
          <span>Home</span>
        </NavLink>

        <NavLink to="/search" className="nav-item">
          <Search size={21} />
          <span>Search</span>
        </NavLink>

        <NavLink to="/library" className="nav-item">
          <Library size={21} />
          <span>Your Library</span>
        </NavLink>

      </nav>

      <div className="sidebar-divider"></div>

      <div className="sidebar-links">

        <button className="sidebar-button">
          <Plus size={20} />
          Create Playlist
        </button>

        {/* <button className="sidebar-button">
          <Heart size={20} />
          Liked Songs
        </button> */}

      </div>

      <div className="premium-box">
        <Crown size={25} color="#1ed760" />

        <h3>Go Premium</h3>

        <p>
          Enjoy unlimited music without interruptions.
        </p>

        <NavLink to="/premium" className="premium-btn">
          Explore Premium
        </NavLink>
      </div>


<Link to="/liked" className="liked-songs-link">
  <Heart size={20} />
  <span>Liked Songs</span>
</Link>
    </aside>
  );
}

export default Sidebar;
