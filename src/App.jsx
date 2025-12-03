import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import VideoLibrary from "./pages/VideoLibrary.jsx";
import ResourcesMap from "./pages/ResourcesMap.jsx";
import Community from "./pages/Community.jsx";

export default function App() {
  return (
    <BrowserRouter>
      {/* NAVIGATION BAR */}
      <header style={headerStyles}>
        <nav style={navStyles}>
          <NavItem to="/" label="Home" />
          <NavItem to="/videos" label="Videos" />
          <NavItem to="/resources" label="Resource Map" />
          <NavItem to="/community" label="Community" />
        </nav>
      </header>

      {/* PAGE CONTENT */}
      <main style={{ width: "100%", margin: "0", paddingTop: "90px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/videos" element={<VideoLibrary />} />
          <Route path="/resources" element={<ResourcesMap />} />
          <Route path="/community" element={<Community />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

/* 🔵 NavLink component with active styling */
function NavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className="nav-item"
      style={({ isActive }) => ({
        ...linkStyles,
        backgroundColor: isActive ? "rgba(255,255,255,0.2)" : "transparent",
      })}
    >
      {label}
    </NavLink>
  );
}

/* 🎨 STYLES */

const headerStyles = {
  width: "100%",
  backgroundColor: "#0b3d91",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 999,
};

const navStyles = {
  display: "flex",
  alignItems: "center",
  gap: "30px",
  padding: "15px 40px",
  width: "100%",
  margin: "0 auto",
  boxSizing: "border-box",
};

const linkStyles = {
  color: "white",
  fontWeight: 500,
  fontSize: "1.1rem",
  textDecoration: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  transition: "all 0.25s ease",
};

const mainStyles = {
  width: "100%",
  margin: 0,
  padding: 0,
};
