import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import RegistrationStudentVerification from "../../../components/registrationStudentVerification/RegistrationStudentVerification";

function renderWithProviders(preloadedState = {}) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
    preloadedState: {
      registration: {
        student: { firstName: "John", lastName: "Doe", email: "john@test.com", dateOfBirth: "2000-01-01", address: "123 St" },
        trainer: { firstName: "", lastName: "", email: "", specialization: "" },
      },
      ...preloadedState,
    },
  });

  return render(
    <Provider store={store}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MemoryRouter>
          <RegistrationStudentVerification />
        </MemoryRouter>
      </LocalizationProvider>
    </Provider>
  );
}

describe("RegistrationStudentVerification component", () => {
  it("should render Registration heading", () => {
    renderWithProviders();
    expect(screen.getByText("Registration")).toBeTruthy();
  });

  it("should render Student subtitle", () => {
    renderWithProviders();
    expect(screen.getByText("Student")).toBeTruthy();
  });

  it("should display student data as read-only", () => {
    renderWithProviders();
    expect(screen.getByDisplayValue("John")).toBeTruthy();
    expect(screen.getByDisplayValue("Doe")).toBeTruthy();
    expect(screen.getByDisplayValue("john@test.com")).toBeTruthy();
    expect(screen.getByDisplayValue("123 St")).toBeTruthy();
  });

  it("should render Submit button", () => {
    renderWithProviders();
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
  });

  it("should show error when auth has error", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: false, error: "Registration failed", profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Registration failed")).toBeTruthy();
  });

  it("should show Submitting... when loading", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: true, error: null, profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Submitting...")).toBeTruthy();
  });
});
