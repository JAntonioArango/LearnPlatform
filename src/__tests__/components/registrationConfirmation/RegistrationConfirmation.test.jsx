import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import RegistrationConfirmation from "../../../components/registrationConfirmation/RegistrationConfirmation";

function renderWithProviders({ route = "/", state = null } = {}) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
    preloadedState: {
      registration: {
        student: { firstName: "John", lastName: "Doe", email: "john@test.com", dateOfBirth: null, address: "" },
        trainer: { firstName: "Jane", lastName: "Smith", email: "jane@test.com", specialization: "Math" },
      },
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[{ pathname: route, state }]}>
        <RegistrationConfirmation />
      </MemoryRouter>
    </Provider>
  );
}

describe("RegistrationConfirmation component", () => {
  it("should render Registration heading", () => {
    renderWithProviders({ state: { role: "student" } });
    expect(screen.getByText("Registration")).toBeTruthy();
  });

  it("should render congratulations text", () => {
    renderWithProviders({ state: { role: "student" } });
    expect(screen.getByText(/Congratulations/)).toBeTruthy();
  });

  it("should display student username for student role", () => {
    renderWithProviders({ state: { role: "student" } });
    expect(screen.getByText("John")).toBeTruthy();
  });

  it("should display trainer username for trainer role", () => {
    renderWithProviders({ state: { role: "trainer" } });
    expect(screen.getByText("Jane")).toBeTruthy();
  });

  it("should display default password", () => {
    renderWithProviders({ state: { role: "student" } });
    expect(screen.getByText("qwerty12345")).toBeTruthy();
  });

  it("should render My account link", () => {
    renderWithProviders({ state: { role: "student" } });
    expect(screen.getByText("My account")).toBeTruthy();
  });
});
