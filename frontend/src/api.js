import axios from "axios";

const API_URL = "http://localhost:5002/api"; // backend URL

export const getTickets = async () => {
  try {
    const res = await axios.get(`${API_URL}/tickets`);
    return res.data;
  } catch (err) {
    console.error("Error fetching tickets:", err);
    return [];
  }
};
