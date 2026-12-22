
import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("adminEmail", email);
    localStorage.setItem("adminPassword", newPassword);

    alert("Password changed successfully! Please login.");
  };

  return (
    <div className="admin-container">
      <h2>Forgot Password?</h2>
      <p>Enter your email and create a new password.</p>

      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>New Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
          minLength={6}
        />

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          minLength={6}
        />

        <button type="submit">Change Password</button>
      </form>

      <div className="forgot-password">
        <Link to="/admin-login">Back to Admin Login</Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
