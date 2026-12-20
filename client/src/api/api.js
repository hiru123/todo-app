import axios from 'axios';

const API = axios.create({
  baseURL: 'https://todo-app-backend-z46m.onrender.com/api',
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;