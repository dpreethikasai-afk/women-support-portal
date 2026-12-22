
const API_URL = "https://women-support-portal-x9c8.onrender.com/api/resources";

export const getResources = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch resources");
  }

  const data = await response.json();

  console.log("Resources received from backend:", data);

  return data;
};
