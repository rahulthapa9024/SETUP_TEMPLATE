import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:3000", // your backend base URL
  withCredentials: true,           // if you use cookies later
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosClient;
