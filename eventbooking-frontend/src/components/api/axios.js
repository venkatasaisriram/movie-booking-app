import axios from "axios";

/* This code snippet is creating an instance of Axios with a base URL of "http://localhost:8080". This
instance can be used to make HTTP requests to the specified base URL. */
const api = axios.create({
  baseURL: "http://localhost:8080",
});
/* This code snippet is setting up a request interceptor for the Axios instance named `api`. The
interceptor function defined within `api.interceptors.request.use()` is executed before sending any
request. */

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;