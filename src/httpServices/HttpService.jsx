// src/services/httpService.js
import axios from "axios";
import { AppConstants } from "../constants/AppConstants";

const httpService = axios.create({
  baseURL: AppConstants.GetUrl(),
  headers: {
    "Content-Type": "application/json",
  },
});

// — REQUEST INTERCEPTOR —
httpService.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Call this once, passing in your themed Swal instance
 * (e.g. createGlobalSwal(theme)).
 */
export function setupResponseInterceptor() {
  httpService.interceptors.response.use(
    (response) => response,
    (error) => {
    
      if (error.response) {
        const status = error.response.status;

        
        // — custom API error codes —
        switch (status) {
          case 401:
            // unauthorized
            localStorage.removeItem("access_token");
            localStorage.removeItem("isLoggedIn");
            // send them back to login
            window.location.href = "/login";
            break;

            default:
                console.error(`Unhandled API error status: ${status}`);
            break;
        }
      }
      return Promise.reject(error);
    }
  );
}

export { httpService };
