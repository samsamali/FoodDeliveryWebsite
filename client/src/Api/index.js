import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
});

// ================= AUTH =================
export const UserSignUp = async (data) =>
  await API.post("/user/signup", data);

export const UserSignIn = async (data) => await API.post("/user/signin", data);

// ================= PRODUCTS =================
export const getAllProducts = async (filter) =>
  await API.get("/food", {
    params: filter,
  });

export const getProductDetails = async (id) => 
    await API.get(`/food/${id}`);

// ================= CART =================
export const getCart = async (token) =>
  await API.get(`/user/cart`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToCart = async (token, data) =>
  await API.post(`/user/cart`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const deleteFromCart = async (token, data) =>
  await API.patch(`/user/cart`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

// ================= FAVOURITES =================
export const getFavourite = async (token) =>
  await API.get(`/user/favourite`, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const addToFavourite = async(token, data) => 
    await API.post(`/user/favourite`, data, {
        headers: {Authorization: `Bearer ${token}`},
    }); 

export const deleteFromFavourite = async(token, data) => 
    await API.patch(`/user/favourite`, data, {
        headers: {Authorization: `Bearer ${token}`},
    }); 

// ================= ORDER =================
export const placeOrder = async (token, data) =>
  await API.post(`/user/order`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getOrder = async (token) =>
  await API.get(`/user/order`, {
    headers: { Authorization: `Bearer ${token}` },
  });