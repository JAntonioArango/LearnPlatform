import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import RegistrationTrainer from "../../../components/registrationTrainer/RegistrationTrainer";

function renderWithProviders(ui) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>{ui}</MemoryRouter>
    </Provider>
  );
}

describe("RegistrationTrainer component", () => {
  it("should render Registration heading", () => {
    renderWithProviders(<RegistrationTrainer />);
    expect(screen.getByText("Registration")).toBeTruthy();
  });

  it("should render Trainer subtitle", () => {
    renderWithProviders(<RegistrationTrainer />);
    expect(screen.getByText("Trainer")).toBeTruthy();
  });

  it("should render form fields", () => {
    renderWithProviders(<RegistrationTrainer />);
    expect(screen.getByText("First Name")).toBeTruthy();
    expect(screen.getByText("Last Name")).toBeTruthy();
    expect(screen.getByText("Email")).toBeTruthy();
    expect(screen.getByText("Specialization")).toBeTruthy();
  });

  it("should render specialization options", () => {
    renderWithProviders(<RegistrationTrainer />);
    expect(screen.getByText("Mathematics")).toBeTruthy();
    expect(screen.getByText("Science")).toBeTruthy();
    expect(screen.getByText("History")).toBeTruthy();
    expect(screen.getByText("Arts")).toBeTruthy();
  });

  it("should render Submit button", () => {
    renderWithProviders(<RegistrationTrainer />);
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
  });
});
