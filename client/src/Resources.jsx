
import { useEffect, useState } from "react";
import { getResources } from "./services/api";

function Resources() {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchResources() {
      try {
        const data = await getResources();
        setResources(data);
      } catch (err) {
        setError("Unable to load resources. Check your backend.");
      } finally {
        setLoading(false);
      }
    }

    fetchResources();
  }, []);

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.title.toLowerCase().includes(search.toLowerCase()) ||
      resource.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || resource.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="resources-page">
      <section className="resources-hero">
        <h1>Women Support Resources</h1>
        <p>
          Explore rights, schemes, helplines, and support organizations.
        </p>
      </section>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search resources..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Rights">Rights</option>
          <option value="Schemes">Schemes</option>
          <option value="Helplines">Helplines</option>
          <option value="Organizations">Organizations</option>
        </select>
      </div>

      {loading && <p className="message">Loading resources...</p>}

      {error && <p className="message">{error}</p>}

      {!loading && !error && filteredResources.length === 0 && (
        <p className="message">No resources found.</p>
      )}

      <div className="resource-container">
        {filteredResources.map((resource) => (
          <div className="resource-card" key={resource._id}>
            <span className="category-label">
              {resource.category}
            </span>

            <h2>{resource.title}</h2>

            <p>{resource.description}</p>

            {resource.contactNumber && (
              <p>
                📞 {resource.contactNumber}
              </p>
            )}

            {resource.websiteLink && (
              <a
                href={resource.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-link"
              >
                View Details →
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Resources;
