
import React from "react";
import { Search, UserCircle, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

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

        <button className="profile-btn">
          <UserCircle size={24} />
          <span>Guest</span>
        </button>

      </div>

    </header>
  );
}

export default Navbar;
