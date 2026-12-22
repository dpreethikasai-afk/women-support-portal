
import { useNavigate } from "react-router-dom";
import "./App.css";

function Profile() {
  const navigate = useNavigate();

  const username = localStorage.getItem("loggedInUser") || "Preethika Sai";
  const email = localStorage.getItem("loggedInEmail") || "dpreethikasai@gmail.com";

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("loggedInEmail");
    navigate("/admin-login");
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>Welcome, {username}!</h1>
        <p>You have successfully logged in.</p>

        <div className="profile-info">
          <h2>My Profile</h2>
          <p><strong>User Name:</strong> {username}</p>
          <p><strong>Email:</strong> {email}</p>
          <p><strong>Role:</strong> Administrator</p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Profile;
