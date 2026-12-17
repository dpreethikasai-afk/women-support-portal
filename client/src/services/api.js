
const API_URL = "http://localhost:5001/api/resources";

// Get all resources
export const getResources = async () => {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch resources");
        }

        return await response.json();
    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
};
