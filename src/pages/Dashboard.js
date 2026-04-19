import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import AppointmentCard from "../components/AppointmentCard";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [symptom, setSymptom] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [recommendedDoctor, setRecommendedDoctor] = useState(null);
  const [notifications, setNotifications] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ LOAD ALL DATA (AUTO REFRESH 🔥)
  useEffect(() => {
    const loadData = () => {
      const saved = JSON.parse(localStorage.getItem("appointments")) || [];
      const notif = JSON.parse(localStorage.getItem("notifications")) || [];

      setAppointments(saved);
      setNotifications(notif);

      // 🔥 Browser Notification
      if (Notification.permission === "granted") {
        notif.slice(-1).forEach((n) => new Notification(n.message));
      }
    };

    loadData();

    // 🔁 जब tab वापस आए तो refresh
    window.addEventListener("focus", loadData);

    // 🔔 Permission
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    return () => window.removeEventListener("focus", loadData);
  }, []);

  // 🤖 AI DOCTOR
  const getRecommendation = () => {
    if (!symptom.trim()) {
      setSuggestion("⚠️ Enter symptoms");
      setRecommendedDoctor(null);
      return;
    }

    const input = symptom.toLowerCase();
    let doctor = {};

    if (input.includes("chest") || input.includes("heart")) {
      doctor = {
        name: "Dr. Sharma",
        type: "Cardiologist 🫀",
        hospital: "AIIMS Delhi",
      };
    } else if (input.includes("tooth")) {
      doctor = {
        name: "Dr. Mehta",
        type: "Dentist 🦷",
        hospital: "Clove Dental Delhi",
      };
    } else if (input.includes("skin")) {
      doctor = {
        name: "Dr. Gupta",
        type: "Dermatologist 🧴",
        hospital: "Skin Institute Delhi",
      };
    } else {
      doctor = {
        name: "Dr. General",
        type: "General Physician 🤒",
        hospital: "Max Hospital Delhi",
      };
    }

    setRecommendedDoctor(doctor);
    setSuggestion(`✅ ${doctor.name} (${doctor.type}) - ${doctor.hospital}`);
  };

  // 📍 MAP
  const openMap = () => {
    if (!recommendedDoctor) return;

    const query = encodeURIComponent(recommendedDoctor.hospital);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank"
    );
  };

  // 🏥 NEARBY
  const findNearbyHospitals = () => {
    if (!navigator.geolocation) return alert("Geolocation not supported");

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        window.open(
          `https://www.google.com/maps/search/hospitals/@${latitude},${longitude},15z`,
          "_blank"
        );
      },
      () => alert("Location permission denied ❌")
    );
  };

  // 📌 SPECIALIST
  const findSpecialistNearby = () => {
    if (!recommendedDoctor) return;

    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;

      const query = encodeURIComponent(recommendedDoctor.type);

      window.open(
        `https://www.google.com/maps/search/${query}/@${latitude},${longitude},15z`,
        "_blank"
      );
    });
  };

  // ✅ AUTO BOOK
  const handleAutoBook = () => {
    if (!recommendedDoctor) return;

    const newAppointment = {
      id: Date.now(),
      doctor: recommendedDoctor.name,
      type: recommendedDoctor.type,
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
    };

    const old = JSON.parse(localStorage.getItem("appointments")) || [];
    const updated = [...old, newAppointment];

    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);

    alert("✅ Appointment Booked!");
  };

  // ❌ DELETE
  const handleDelete = (id) => {
    const updated = appointments.filter((a) => a.id !== id);
    setAppointments(updated);
    localStorage.setItem("appointments", JSON.stringify(updated));
  };

  // 🔍 FILTER
  const filtered = appointments.filter((a) =>
    a.doctor.toLowerCase().includes(search.toLowerCase())
  );

  // 📊 CHART
  const chartData = [
    {
      name: "Pending",
      value: appointments.filter((a) => a.status === "Pending").length,
    },
    {
      name: "Completed",
      value: appointments.filter((a) => a.status === "Completed").length,
    },
  ];

  return (
    <div className={dark ? "dark" : ""}>

      {/* HEADER */}
      <div className="header">
        <h4>🏥 Dashboard</h4>

        <div>
          <button className="btn btn-warning" onClick={() => setDark(!dark)}>
            🌙
          </button>

          <button className="btn btn-success" onClick={() => navigate("/login")}>
            Login
          </button>

          <button
            className="btn btn-danger"
            onClick={() => {
              localStorage.clear();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <div>
          <h2>Online Appointment Booking</h2>
          <p>Welcome {user?.name || "User"} 👋</p>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="actions">
        <button className="btn-custom blue" onClick={() => navigate("/book")}>
          Book Appointment
        </button>

        <button className="btn-custom cyan" onClick={findNearbyHospitals}>
          🏥 Nearby Hospitals
        </button>
      </div>

      <div className="container mt-4">

        {/* 🔔 NOTIFICATIONS */}
        <div className="card-box">
          <h5>🔔 Notifications</h5>

          {notifications.length === 0 ? (
            <p>No notifications</p>
          ) : (
            notifications.slice(-3).map((n, i) => (
              <div key={i} className="alert alert-success">
                {n.message}
                <br />
                <small>{n.time}</small>
              </div>
            ))
          )}
        </div>

        {/* 🤖 AI */}
        <div className="card-box">
          <h5>🤖 AI Doctor Recommendation</h5>

          <input
            className="form-control my-2"
            placeholder="Enter symptoms..."
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
          />

          <button className="btn btn-primary" onClick={getRecommendation}>
            Get Suggestion
          </button>

          {suggestion && (
            <div className="alert alert-info mt-2">{suggestion}</div>
          )}

          {recommendedDoctor && (
            <>
              <button className="btn btn-success mt-2 me-2" onClick={handleAutoBook}>
                ✅ Book
              </button>

              <button className="btn btn-info mt-2 me-2" onClick={openMap}>
                📍 Map
              </button>

              <button className="btn btn-warning mt-2" onClick={findSpecialistNearby}>
                🏥 Nearby Specialist
              </button>
            </>
          )}
        </div>

        {/* SEARCH */}
        <input
          className="form-control my-3"
          placeholder="Search doctor..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* CHART */}
        <div className="card-box">
          <h5>📊 Appointment Stats</h5>

          <BarChart width={350} height={200} data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </div>

        {/* 📋 APPOINTMENTS */}
        {filtered.map((a) => (
          <AppointmentCard
            key={a.id}
            data={a}
            onDelete={handleDelete}
          />
        ))}

      </div>

      {/* FOOTER */}
      <div className="footer">
        © 2026 Digital India | Smart Healthcare System
      </div>
    </div>
  );
}

export default Dashboard;