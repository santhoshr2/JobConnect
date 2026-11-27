import axios from "axios";

// Automatically attach JWT token to API requests
axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("jobconnect_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Automatically handle expired or invalid JWT tokens
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const code = error.response?.data?.code;

    const authErrors = [
      "TOKEN_EXPIRED",
      "INVALID_TOKEN",
      "USER_INACTIVE",
    ];

    if (status === 401 && authErrors.includes(code)) {
      localStorage.removeItem("jobconnect_token");
      localStorage.removeItem("jobconnect_user");

      window.dispatchEvent(new Event("auth-change"));

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export default axios;