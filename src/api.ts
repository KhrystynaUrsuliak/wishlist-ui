import axios, { type AxiosRequestConfig } from 'axios'
import { useAuthStore } from './store/auth'

const API_BASE =
  (import.meta.env.VITE_API_BASE as string | undefined) || '/api'

const api = axios.create({
  baseURL: API_BASE,
})


api.interceptors.request.use((config) => {
  const auth = useAuthStore();

  if (auth.token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${auth.token}`;
  }

  return config;
});

export default api
