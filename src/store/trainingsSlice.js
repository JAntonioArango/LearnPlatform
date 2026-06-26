import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  trainerName: "",
  specialization: "",
  fromDate: "2026-06-23",
  toDate: "2026-06-23",
};

const trainingsSlice = createSlice({
  name: "trainings",
  initialState,
  reducers: {
    setFilters(state, action) {
      return { ...state, ...action.payload };
    },
    clearFilters() {
      return initialState;
    },
  },
});

export const { setFilters, clearFilters } = trainingsSlice.actions;
export default trainingsSlice.reducer;
