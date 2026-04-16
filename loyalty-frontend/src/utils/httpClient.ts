import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const httpClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.request.use((config) => {
  const userId = localStorage.getItem("loyalty_user_id");
  if (userId) {
    config.headers["X-User-Id"] = userId;
  }
  return config;
});

export const httpPost = async <T>(url: string, data: any): Promise<T> => {
  const response = await httpClient.post<T>(url, data);
  return response.data;
};

export const httpGet = async <T>(url: string): Promise<T> => {
  const response = await httpClient.get<T>(url);
  return response.data;
};

export default httpClient;
