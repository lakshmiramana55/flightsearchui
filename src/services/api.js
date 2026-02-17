import axios from "axios";

const API_BASE_URL = "https://localhost:5173/api"; 

export const getDestinations = async (origin) => {
  if (!origin) {
    throw new Error("Origin is required");
  }

  try {
    const response = await axios.get(
      `${API_BASE_URL}/airports/destinations/${origin}`
    );

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(error.response.data.message || "Server error");
    } else {
      throw new Error("Network error. Check backend connection.");
    }
  }
};
