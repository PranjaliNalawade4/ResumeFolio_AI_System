import axios from "axios";
import API from "./useApi";

// ✅ Register (NO TOKEN)
export const registerUser = async (data) => {
  const response = await axios.post(
    "http://127.0.0.1:8000/api/register/",
    data
  );
  return response.data;
};

// ✅ Login (can use API OR axios, both fine)
export const loginUser = async (data) => {
  const response = await axios.post(
    "http://127.0.0.1:8000/api/token/",
    data
  );

  localStorage.setItem("access_token", response.data.access);
  localStorage.setItem("refresh_token", response.data.refresh);

  return response.data;
};

// ✅ Logout
export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
};