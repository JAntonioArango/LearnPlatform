import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoggedIn: false,
  username: "",
  profile: {
    firstName: "Marta",
    lastName: "Black",
    userName: "Marta_st",
    dateOfBirth: "01.01.2001",
    address: "123 Main Street Boston, MA 02108 United States",
    active: true,
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      state.isLoggedIn = true;
      state.username = action.payload.username;
    },
    logout(state) {
      state.isLoggedIn = false;
      state.username = "";
    },
    setProfile(state, action) {
      state.profile = { ...state.profile, ...action.payload };
    },
  },
});

export const { login, logout, setProfile } = authSlice.actions;
export default authSlice.reducer;
