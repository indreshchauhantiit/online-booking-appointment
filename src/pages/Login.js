import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");

    if (!email || !password) {
      setError("Enter email & password");
      return;
    }

    // ✅ clean input (important)
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    // ✅ ADMIN LOGIN
    if (cleanEmail === "admin@gmail.com") {
      if (cleanPassword === "123") {
        localStorage.setItem("token", "dummyToken");
        navigate("/admin");
      } else {
        setError("Wrong Admin Password ❌");
      }
      return;
    }

    // ✅ NORMAL USER LOGIN (FIXED)
    localStorage.setItem("token", "dummyToken");
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h3 className="login-title">Admin Login</h3>

        <input
          className="form-control my-2"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control my-2"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ERROR MESSAGE */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button className="btn btn-primary w-100 mt-2" onClick={handleLogin}>
          Login
        </button>

        {/* SIGNUP */}
        <p className="text-center mt-3">
          Don't have an account?{" "}
          <button className="link-btn" onClick={() => navigate("/signup")}>
            Sign Up
          </button>
        </p>

        {/* BACK */}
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

export default Login;