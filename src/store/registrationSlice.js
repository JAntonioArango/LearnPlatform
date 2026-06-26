import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  student: {
    firstName: "",
    lastName: "",
    email: "",
    dateOfBirth: null,
    address: "",
  },
  trainer: {
    firstName: "",
    lastName: "",
    email: "",
    specialization: "",
  },
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setStudentData(state, action) {
      state.student = { ...state.student, ...action.payload };
    },
    clearStudent(state) {
      state.student = initialState.student;
    },
    setTrainerData(state, action) {
      state.trainer = { ...state.trainer, ...action.payload };
    },
    clearTrainer(state) {
      state.trainer = initialState.trainer;
    },
  },
});

export const { setStudentData, clearStudent, setTrainerData, clearTrainer } =
  registrationSlice.actions;
export default registrationSlice.reducer;
