
import React from "react";
import { Search, UserCircle, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { User } from "lucide-react";
function Navbar() {

  const navigate = useNavigate();

  return (
    <header className="navbar">

      <div className="navbar-search"
        onClick={() => navigate("/search")}>

        <Search size={20} />

        <span>What do you want to listen to?</span>

      </div>

      <div className="navbar-right">

        <button className="icon-btn">
          <Bell size={20} />
        </button>

        <button
      className="profile-btn"
      onClick={() => navigate("/login")}
    >
      <User size={20} />
    </button>

      </div>

    </header>
  );
}

export default Navbar;
