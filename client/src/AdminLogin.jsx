
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("adminEmail");
    const savedPassword = localStorage.getItem("adminPassword");

    if (email === savedEmail && password === savedPassword) {
      localStorage.setItem("loggedInUser", "Preethika Sai");
      localStorage.setItem("loggedInEmail", email);

      window.dispatchEvent(new Event("loginUpdate"));

      navigate("/");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Login</h2>

      <p>Login to manage Women Support Portal resources</p>

      <form onSubmit={handleLogin}>
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="forgot-password">
          <Link to="/forgot-password">
            Forgot Password?
          </Link>
        </div>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default AdminLogin;
