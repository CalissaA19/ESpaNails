import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

export const createBooking = (data) => api.post("/bookings", data).then(r => r.data);
export const createVIPSignup = (data) => api.post("/vip-signups", data).then(r => r.data);

export const adminFetch = async (path, token) => {
  const res = await api.get(path, { headers: { "X-Admin-Token": token } });
  return res.data;
};
