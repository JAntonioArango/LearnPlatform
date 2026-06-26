import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import registrationReducer from "./registrationSlice";
import trainingsReducer from "./trainingsSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    registration: registrationReducer,
    trainings: trainingsReducer,
  },
});

export default store;
