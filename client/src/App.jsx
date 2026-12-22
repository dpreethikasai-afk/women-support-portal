
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./Home.jsx";
import Resources from "./Resources.jsx";
import AdminLogin from "./AdminLogin.jsx";
import ForgotPassword from "./ForgotPassword.jsx";
import Profile from "./Profile.jsx";
import "./App.css";

function Navbar() {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const updateUser = () => {
      const name = localStorage.getItem("loggedInUser");
      const email = localStorage.getItem("loggedInEmail");

      if (name && email) {
        setUser({ name, email });
      } else {
        setUser(null);
      }
    };

    updateUser();
    window.addEventListener("loginUpdate", updateUser);

    return () => window.removeEventListener("loginUpdate", updateUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("loggedInEmail");
    setUser(null);
    setShowMenu(false);
    navigate("/admin-login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Women Support Portal
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/resources">Resources</Link>

        {!user && <Link to="/admin-login">Admin Login</Link>}

        {user && (
          <div className="user-menu">
            <button
              className="user-button"
              onClick={() => setShowMenu(!showMenu)}
            >
              <span className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </span>
              {user.name} ▾
            </button>

            {showMenu && (
              <div className="user-dropdown">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <button onClick={() => navigate("/profile")}>
                  My Profile
                </button>
                <button onClick={logout}>Logout</button>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
