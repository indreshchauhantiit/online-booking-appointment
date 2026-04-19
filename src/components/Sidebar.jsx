import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AdminPanel.css";

function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ☰ HAMBURGER */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      {/* SIDEBAR */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <h4>🏥 ORS</h4>

        <ul>
          <li><Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link></li>
          <li><Link to="/book" onClick={() => setOpen(false)}>Book</Link></li>
          <li><Link to="/admin" onClick={() => setOpen(false)}>Admin</Link></li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;