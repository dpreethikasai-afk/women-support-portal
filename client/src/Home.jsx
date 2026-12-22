
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Women Support & Awareness Portal</h1>
          <h2>Know Your Rights. Access Support.</h2>
          <p>
            Build a safer and stronger future.
            Discover government schemes, legal rights,
            helplines, and support organizations.
          </p>

          <Link to="/resources" className="btn">
            Explore Resources →
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80"
            alt="Confident woman"
          />
        </div>
      </section>

      <section className="categories">
        <Link to="/resources?category=Rights" className="category-card">
          <h2>⚖️</h2>
          <h3>Women's Rights</h3>
          <p>Know your rights</p>
        </Link>

        <Link to="/resources?category=Schemes" className="category-card">
          <h2>🏛️</h2>
          <h3>Government Schemes</h3>
          <p>Discover opportunities</p>
        </Link>

        <Link to="/resources?category=Helplines" className="category-card">
          <h2>📞</h2>
          <h3>Helplines</h3>
          <p>Get immediate help</p>
        </Link>

        <Link to="/resources?category=Organizations" className="category-card">
          <h2>👩‍👩‍👧</h2>
          <h3>Organizations</h3>
          <p>Find support groups</p>
        </Link>
      </section>

      <section className="home-info">
        <h2>Every Woman Deserves Support</h2>
        <p>
          Access trusted information and helpful resources
          to improve safety, education, and opportunities.
        </p>

        <Link to="/resources" className="btn">
          View All Resources
        </Link>
      </section>
    </div>
  );
}

export default Home;
