import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Button from "./components/Button";
import Tentang from "./Pages/Tentang";
import SoftSkill from "./Pages/SoftSkill";
import Achievement from "./Pages/Achievement";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Navbar */}
        <nav className="navbar">
          <Link to="/">
            <Button text="Tentang" />
          </Link>
          <Link to="/soft-skill">
            <Button text="Soft Skill" />
          </Link>
          <Link to="/achievement">
            <Button text="Achievement" />
          </Link>
        </nav>

        {/* Routes */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Tentang />} />
            <Route path="/soft-skill" element={<SoftSkill />} />
            <Route path="/achievement" element={<Achievement />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}