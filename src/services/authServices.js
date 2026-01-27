

import { registerUserApi, loginUserApi, fetchUserApi } from "../api/authApi";

export const registerUserService = async (formData) => {
  try {
    const response = await registerUserApi(formData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: "Registration failed" };
  }
};

export const loginUserService = async (formData) => {
  try {
    const response = await loginUserApi(formData);
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: "Login failed" };
  }
};

export const fetchUserProfile = async () => {
  try {
    const response = await fetchUserApi();
    return response.data; // your backend should return user info
  } catch (err) {
    throw err.response?.data || { message: "Failed to fetch user profile" };
  }
};
