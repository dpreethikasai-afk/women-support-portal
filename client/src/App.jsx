
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home.jsx";
import Resources from "./Resources.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <Link to="/" className="logo">
          🌸 Women Support Portal
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/admin">Admin Login</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<Resources />} />
        <Route
          path="/admin"
          element={<h2 className="page-title">Admin Login</h2>}
        />
      </Routes>

      <footer>
        <p>Women Support & Awareness Portal</p>
        <p>Empower • Support • Thrive</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
