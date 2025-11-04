import api from "../config/api";

export const register = async (username, password) => {
  try {
    const response = await api.post("/auth/register", { username, password });
    return { success: true, data: response.data };
  } catch (error) {
    console.error("Register error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Registrasi gagal",
    };
  }
};

export const login = async (username, password) => {
  try {
    const response = await api.post("/auth/login", { username, password });

    const { token, user } = response.data;

    if (!token) {
      return { success: false, message: "Token tidak ditemukan di response" };
    }

    localStorage.setItem("token", token);
    if (user) localStorage.setItem("user", JSON.stringify(user));

    return { success: true, user: user || null, token };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      message: error.response?.data?.message || "Login gagal",
    };
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
