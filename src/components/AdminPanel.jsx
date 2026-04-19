import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./AdminPanel.css";

function AdminPanel() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ LOAD DATA
  useEffect(() => {
    const loadData = () => {
      const saved = JSON.parse(localStorage.getItem("appointments")) || [];
      setData(saved);
    };

    loadData();
    window.addEventListener("focus", loadData);

    return () => window.removeEventListener("focus", loadData);
  }, []);

  // ✅ LOGOUT
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // ❌ DELETE + NOTIFICATION
  const handleDelete = (id) => {
    const deleted = data.find((a) => a.id === id);

    const updated = data.filter((a) => a.id !== id);
    setData(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      message: `❌ Your appointment with ${deleted?.doctor} was cancelled`,
      time: new Date().toLocaleString(),
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));
  };

  // ✅ ACCEPT WITH TIME 🔥
  const handleAccept = (id, time) => {
    if (!time) {
      alert("⏰ Please select time first");
      return;
    }

    const updated = data.map((a) =>
      a.id === id
        ? { ...a, status: "Completed", time: time }
        : a
    );

    setData(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));

    const accepted = updated.find((a) => a.id === id);

    const notifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push({
      message: `✅ Appointment with ${accepted?.doctor} confirmed at ${time}`,
      time: new Date().toLocaleString(),
    });

    localStorage.setItem("notifications", JSON.stringify(notifications));
  };

  // 🔄 TOGGLE
  const handleToggle = (id) => {
    const updated = data.map((a) =>
      a.id === id
        ? {
            ...a,
            status: a.status === "Pending" ? "Completed" : "Pending",
          }
        : a
    );

    setData(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  // 📊 STATS
  const pending = data.filter((a) => a.status === "Pending").length;
  const completed = data.filter((a) => a.status === "Completed").length;

  return (
    <div className="admin-container">
      <Sidebar />

      <div className="admin-main">

        {/* HEADER */}
        <div className="admin-header">
          <h3>🏥 Admin Dashboard</h3>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* HERO */}
        <div className="admin-hero">
          <h2>Welcome {user?.name || "Admin"} 👋</h2>
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat-card">
            <h4>Total</h4>
            <p>{data.length}</p>
          </div>

          <div className="stat-card">
            <h4>Pending</h4>
            <p>{pending}</p>
          </div>

          <div className="stat-card">
            <h4>Completed</h4>
            <p>{completed}</p>
          </div>
        </div>

        {/* LIST */}
        <div className="appointments">
          <h4>All Appointments</h4>

          {data.length === 0 ? (
            <p>No appointments found</p>
          ) : (
            data.map((a) => (
              <div key={a.id} className="appointment-card">

                <div>
                  <h5>{a.doctor}</h5>
                  <p>{a.type} | {a.date}</p>

                  {/* ⏰ SHOW TIME */}
                  {a.time && (
                    <p style={{ color: "green" }}>
                      ⏰ Time: {a.time}
                    </p>
                  )}

                  <span className={a.status === "Pending" ? "badge pending" : "badge done"}>
                    {a.status}
                  </span>
                </div>

                <div className="actions-btn">

                  {/* ⏰ TIME INPUT */}
                  {a.status === "Pending" && (
                    <>
                      <input
                        type="time"
                        onChange={(e) => (a.selectedTime = e.target.value)}
                      />

                      <button
                        className="accept-btn"
                        onClick={() => handleAccept(a.id, a.selectedTime)}
                      >
                        Accept
                      </button>
                    </>
                  )}

                  <button
                    className="status-btn"
                    onClick={() => handleToggle(a.id)}
                  >
                    Toggle
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(a.id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER */}
        <div className="admin-footer">
          © 2026 Digital India | Smart Healthcare System
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;