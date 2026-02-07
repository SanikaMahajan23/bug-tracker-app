import axios from "axios";

const API_URL = "http://localhost:5002/api/comments";

export const getComments = (ticketId) =>
  axios.get(`${API_URL}/${ticketId}`);

export const addComment = (data, token) =>
  axios.post(API_URL, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
