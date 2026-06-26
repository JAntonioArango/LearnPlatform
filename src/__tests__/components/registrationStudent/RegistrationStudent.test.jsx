import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import RegistrationStudent from "../../../components/registrationStudent/RegistrationStudent";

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
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MemoryRouter>{ui}</MemoryRouter>
      </LocalizationProvider>
    </Provider>
  );
}

describe("RegistrationStudent component", () => {
  it("should render Registration heading", () => {
    renderWithProviders(<RegistrationStudent />);
    expect(screen.getByText("Registration")).toBeTruthy();
  });

  it("should render Student subtitle", () => {
    renderWithProviders(<RegistrationStudent />);
    expect(screen.getByText("Student")).toBeTruthy();
  });

  it("should render form fields", () => {
    renderWithProviders(<RegistrationStudent />);
    expect(screen.getByText("First Name")).toBeTruthy();
    expect(screen.getByText("Last Name")).toBeTruthy();
    expect(screen.getByText("Email")).toBeTruthy();
    expect(screen.getByText("Date of Birth (optional)")).toBeTruthy();
    expect(screen.getByText("Address (optional)")).toBeTruthy();
  });

  it("should render Submit button", () => {
    renderWithProviders(<RegistrationStudent />);
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
  });
});
