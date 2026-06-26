import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import authReducer from "../../store/authSlice";
import registrationReducer from "../../store/registrationSlice";
import trainingsReducer from "../../store/trainingsSlice";
import RegistrationStudentPage from "../../pages/RegistrationStudentPage";

describe("RegistrationStudentPage", () => {
  it("should render the registration student form", () => {
    const store = configureStore({
      reducer: { auth: authReducer, registration: registrationReducer, trainings: trainingsReducer },
    });
    render(
      <Provider store={store}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <MemoryRouter>
            <RegistrationStudentPage />
          </MemoryRouter>
        </LocalizationProvider>
      </Provider>
    );
    expect(screen.getByText("Student")).toBeTruthy();
  });
});
