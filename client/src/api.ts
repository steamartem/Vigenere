import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' }
});

export interface Payload { password: string; message: string; }
export interface Result { result: string; }
export interface ErrorResponse { error: string; }

export const encodeMessage = async (data: Payload) => {
  const res = await api.post<Result>('/encode', data);
  return res.data;
};

export const decodeMessage = async (data: Payload) => {
  const res = await api.post<Result>('/decode', data);
  return res.data;
};

export default api;
