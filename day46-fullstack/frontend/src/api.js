import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000' // Day 49: this becomes your Render URL in production
});

export const getQuoteById = (id) => {
  return api.get(`/api/quotes/${id}`);
}; 

export default api;