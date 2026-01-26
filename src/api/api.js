// import axios from "axios";

// const API_URL = import.meta.env.VITE_API_BASE_URL ||
//     "localhost:3000/api" // fallback 
// const instance = axios.create(
//     {
//         baseURL: API_URL,
//         headers: {
//             'Content-Type': 'application/json'
//         }
//     }
// )

// instance.interceptors.request.use((config) => {
//     const token = localStorage.getItem("token") 
//     if(token){
//         config.headers.Authorixation = "Bearer" + token
//     }
// })

// export default instance;

// src/api.js
import axios from "./axios"; // uses your instance above

// Use /users/register to match your backend route
export const registerUserApi = (data) => axios.post("/users/register", data);

// If you implement login, your backend needs /auth/login route
export const loginUserApi = (data) => axios.post("/users/login", data);

// Optional: fetch current user
export const fetchUserApi = () => axios.get("/users/me");
