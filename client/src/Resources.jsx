import "./Resources.css";
import { useEffect, useState } from "react";

const API_URL = "https://women-support-portal-x9c8.onrender.com/api/resources";

function Resources() {
    const [resources, setResources] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(API_URL)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch resources");
                }
                return response.json();
            })
            .then((data) => {
                setResources(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    const categories = [
        "All",
        "Women's Rights",
        "Government Schemes",
        "Helplines",
        "Support Organizations"
    ];

    const filteredResources =
        selectedCategory === "All"
            ? resources
            : resources.filter(
                  (resource) => resource.category === selectedCategory
              );

    if (loading) {
        return <h2>Loading resources...</h2>;
    }

    if (error) {
        return (
            <div className="resources-page">
                <h2>Unable to Load Resources</h2>
                <p>{error}</p>
                <p>Please check whether the backend server is running.</p>
            </div>
        );
    }

    return (
        <div className="resources-page">
            <div className="resources-header">
                <h1>Women Support Resources</h1>
                <p>
                    Find helpful information, government schemes,
                    helplines, and support organizations.
                </p>
            </div>

            <div className="category-filters">
                {categories.map((category) => (
                    <button
                        key={category}
                        className={
                            selectedCategory === category
                                ? "filter-btn active"
                                : "filter-btn"
                        }
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="resources-grid">
                {filteredResources.length > 0 ? (
                    filteredResources.map((resource) => (
                        <div className="resource-card" key={resource._id}>
                            <span className="resource-category">
                                {resource.category}
                            </span>

                            <h2>{resource.title}</h2>

                            <p>{resource.description}</p>

                            {resource.contactNumber && (
                                <p>
                                    <strong>Contact:</strong>{" "}
                                    {resource.contactNumber}
                                </p>
                            )}

                            {resource.websiteLink && (
                                <a
                                    href={resource.websiteLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="resource-link"
                                >
                                    Visit Website →
                                </a>
                            )}
                        </div>
                    ))
                ) : (
                    <p className="no-resources">
                        No resources found in this category.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Resources;
