import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import LoginForm from "../../../components/loginForm/LoginForm";

jest.mock("react-google-recaptcha", () => {
  return function MockReCAPTCHA() {
    return <div data-testid="mock-recaptcha" />;
  };
});

function renderWithProviders(preloadedState = {}) {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
    preloadedState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    </Provider>
  );
}

describe("LoginForm component", () => {
  it("should render Sign In heading", () => {
    renderWithProviders();
    expect(screen.getByRole("heading", { name: "Sign In" })).toBeTruthy();
  });

  it("should render username and password inputs", () => {
    renderWithProviders();
    expect(screen.getByLabelText("User name")).toBeTruthy();
    expect(screen.getByLabelText("Password")).toBeTruthy();
  });

  it("should render Sign In button", () => {
    renderWithProviders();
    expect(screen.getByRole("button", { name: "Sign In" })).toBeTruthy();
  });

  it("should render Sign up link", () => {
    renderWithProviders();
    expect(screen.getByText("Sign up")).toBeTruthy();
  });

  it("should render recaptcha", () => {
    renderWithProviders();
    expect(screen.getByTestId("mock-recaptcha")).toBeTruthy();
  });

  it("should show error message when auth has error", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: false, error: "Invalid credentials", profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Invalid credentials")).toBeTruthy();
  });

  it("should show 'Signing in...' when loading", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: true, error: null, profile: { username: "", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Signing in...")).toBeTruthy();
  });

  it("should not show error text when no error", () => {
    renderWithProviders();
    expect(screen.queryByText("Invalid credentials")).toBeNull();
  });
});
