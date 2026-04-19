import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

function BookAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    doctor: "",
    type: "",
    date: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ✅ AUTO FILL FROM AI
  useEffect(() => {
    const auto = JSON.parse(localStorage.getItem("autoDoctor"));

    if (auto) {
      setForm((prev) => ({
        ...prev,
        doctor: auto.name,
        type: auto.type,
      }));

      localStorage.removeItem("autoDoctor");
    }

    // 🔔 Notification permission
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  // 📄 PDF GENERATE
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Appointment Receipt", 20, 20);

    doc.setFontSize(12);
    doc.text(`Name: ${form.name}`, 20, 40);
    doc.text(`Age: ${form.age}`, 20, 50);
    doc.text(`Doctor: ${form.doctor}`, 20, 60);
    doc.text(`Type: ${form.type}`, 20, 70);
    doc.text(`Date: ${form.date}`, 20, 80);
    doc.text("Status: Pending", 20, 90);

    doc.save("appointment.pdf");
  };

  // 🔔 NOTIFICATION
  const showNotification = () => {
    if (Notification.permission === "granted") {
      new Notification("Appointment Booked ✅", {
        body: `${form.name} - ${form.doctor} on ${form.date}`,
      });
    }
  };

  // 📩 EMAIL (SIMULATION)
  const sendEmail = () => {
    alert(
      `📩 Email Sent!\nName: ${form.name}\nDoctor: ${form.doctor}\nDate: ${form.date}`
    );
  };

  const handleSubmit = () => {
    if (!form.name || !form.age || !form.doctor || !form.type || !form.date) {
      setError("⚠️ Please fill all fields");
      return;
    }

    const oldData = JSON.parse(localStorage.getItem("appointments")) || [];

    const newAppointment = {
      ...form,
      id: Date.now(),
      status: "Pending",
    };

    const newData = [...oldData, newAppointment];

    localStorage.setItem("appointments", JSON.stringify(newData));

    setSuccess("✅ Appointment Booked Successfully!");

    // 🔥 FEATURES
    generatePDF();
    showNotification();
    sendEmail();

    setTimeout(() => {
      navigate("/dashboard");
    }, 1500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f5f6fa", paddingTop: "50px" }}>

      <style>{`
        .card-box {
          max-width: 450px;
          margin: auto;
          background: white;
          padding: 30px;
          border-radius: 12px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
          color: #0a3d62;
        }

        .btn-submit {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 25px;
          background: #3a86ff;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }

        .btn-submit:hover {
          background: #265df2;
        }

        .back-btn {
          margin-top: 10px;
          background: transparent;
          border: none;
          color: #0a3d62;
          cursor: pointer;
        }
      `}</style>

      <div className="card-box">
        <h2 className="title">📅 Book Appointment</h2>

        {/* ERROR */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* SUCCESS */}
        {success && <div className="alert alert-success">{success}</div>}

        {/* NAME */}
        <input
          className="form-control my-2"
          name="name"
          value={form.name}
          placeholder="👤 Your Name"
          onChange={handleChange}
        />

        {/* AGE */}
        <input
          type="number"
          className="form-control my-2"
          name="age"
          value={form.age}
          placeholder="🎂 Age"
          onChange={handleChange}
        />

        {/* DOCTOR */}
        <input
          className="form-control my-2"
          name="doctor"
          value={form.doctor}
          placeholder="👨‍⚕️ Doctor Name"
          onChange={handleChange}
        />

        {/* TYPE */}
        <input
          className="form-control my-2"
          name="type"
          value={form.type}
          placeholder="🩺 Specialization"
          onChange={handleChange}
        />

        {/* DATE */}
        <input
          type="date"
          className="form-control my-2"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <button className="btn-submit mt-3" onClick={handleSubmit}>
          Submit Appointment
        </button>

        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ⬅ Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default BookAppointment;