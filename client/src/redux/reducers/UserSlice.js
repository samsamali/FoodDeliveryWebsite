import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    UpdateUser: (state, action) => {
      state.currentUser = action.payload.user;
    },
    // UserSlice.js
loginSuccess: (state, action) => {
  state.currentUser = action.payload.user;
  localStorage.setItem("foodeli-app-token", action.payload.token);
},
logout: (state) => {
  state.currentUser = null;
  localStorage.removeItem("foodeli-app-token");
},
  },
});

export const { UpdateUser, loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;