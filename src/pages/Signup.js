import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css"; // ✅ CSS import

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSignup = () => {
    if (name && email && phone && password) {
      const userData = { name, email, phone };
      localStorage.setItem("user", JSON.stringify(userData));

      alert("Signup Successful ✅");
      navigate("/login");
    } else {
      alert("All fields required");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h3 className="signup-title">ORS Sign Up</h3>

        <input
          className="form-control my-2"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="form-control my-2"
          placeholder="Phone"
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-success w-100 mt-2" onClick={handleSignup}>
          Sign Up
        </button>

        {/* LOGIN */}
        <p className="text-center mt-3">
          Already have an account?{" "}
          <button className="link-btn" onClick={() => navigate("/login")}>
            Login
          </button>
        </p>

        {/* BACK BUTTON */}
        <button
          className="btn btn-secondary w-100 mt-2"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Signup;