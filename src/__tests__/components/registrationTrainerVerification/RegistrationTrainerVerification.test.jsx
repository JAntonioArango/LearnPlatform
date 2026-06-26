import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import RegistrationTrainerVerification from "../../../components/registrationTrainerVerification/RegistrationTrainerVerification";

function renderWithProviders(preloadedState = {}) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
    preloadedState: {
      registration: {
        student: { firstName: "", lastName: "", email: "", dateOfBirth: null, address: "" },
        trainer: { firstName: "Jane", lastName: "Smith", email: "jane@test.com", specialization: "math" },
      },
      ...preloadedState,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <RegistrationTrainerVerification />
      </MemoryRouter>
    </Provider>
  );
}

describe("RegistrationTrainerVerification component", () => {
  it("should render Registration heading", () => {
    renderWithProviders();
    expect(screen.getByText("Registration")).toBeTruthy();
  });

  it("should render Trainer subtitle", () => {
    renderWithProviders();
    expect(screen.getByText("Trainer")).toBeTruthy();
  });

  it("should display trainer data as read-only", () => {
    renderWithProviders();
    expect(screen.getByDisplayValue("Jane")).toBeTruthy();
    expect(screen.getByDisplayValue("Smith")).toBeTruthy();
    expect(screen.getByDisplayValue("jane@test.com")).toBeTruthy();
  });

  it("should render Submit button", () => {
    renderWithProviders();
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
  });

  it("should show error when auth has error", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: false, error: "User exists", profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("User exists")).toBeTruthy();
  });

  it("should show Submitting... when loading", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: true, error: null, profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Submitting...")).toBeTruthy();
  });
});
