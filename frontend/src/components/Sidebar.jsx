import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="bg-ink text-sand p-6 flex flex-col gap-6">
      <div>
        <h1 className="font-display text-3xl">GeoVault</h1>
        <p className="text-sm text-sand/70">Your private location archive.</p>
      </div>
      <nav className="flex flex-col gap-2">
        <NavLink
          to="/map"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg font-medium transition ${
              isActive ? "bg-sand text-ink" : "text-sand/80 hover:bg-sand/10"
            }`
          }
        >
          Interactive Map
        </NavLink>
        <NavLink
          to="/upload"
          className={({ isActive }) =>
            `px-4 py-2 rounded-lg font-medium transition ${
              isActive ? "bg-sand text-ink" : "text-sand/80 hover:bg-sand/10"
            }`
          }
        >
          File Upload
        </NavLink>
      </nav>
      <button
        type="button"
        onClick={handleLogout}
        className="mt-auto px-4 py-2 rounded-lg border border-sand/50 text-sand hover:bg-sand/10 transition"
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
