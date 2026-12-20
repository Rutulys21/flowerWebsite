import axios from "axios";

// Vite env kintamasis - jei .env faile (arba build metu) nustatytas
// VITE_API_URL, naudojamas jis; kitu atveju - localhost dev serveriui.
// Produkcijoje reikės sukurti .env.production failą su:
//   VITE_API_URL=https://api.jusudomenas.lt/api
// (arba koks bebūtų tikras backend'o adresas)

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (error.config.url.includes("/auth/login")) {
        return Promise.reject(error);
      }
      localStorage.removeItem("token");
      localStorage.removeItem("vartotojas");
      window.location.href = "/prisijungti";
    }
    return Promise.reject(error);
  },
);

export default api;
