import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import Security from "../../../components/security/Security";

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
        <Security />
      </MemoryRouter>
    </Provider>
  );
}

describe("Security component", () => {
  it("should render Security heading", () => {
    renderWithProviders();
    expect(screen.getByText("Security")).toBeTruthy();
  });

  it("should render Change Password sidebar item", () => {
    renderWithProviders();
    expect(screen.getByText("Change Password")).toBeTruthy();
  });

  it("should render password fields", () => {
    renderWithProviders();
    expect(screen.getByPlaceholderText("Enter current password")).toBeTruthy();
    expect(screen.getByPlaceholderText("Enter new password")).toBeTruthy();
    expect(screen.getByPlaceholderText("Confirm new password")).toBeTruthy();
  });

  it("should render Cancel and Change password buttons", () => {
    renderWithProviders();
    expect(screen.getByText("Cancel")).toBeTruthy();
    expect(screen.getByText("Change password")).toBeTruthy();
  });

  it("should show error message when auth has error", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: false, error: "Wrong password", profile: { username: "testuser", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Wrong password")).toBeTruthy();
  });

  it("should show 'Saving...' when loading", () => {
    renderWithProviders({
      auth: { token: null, isLoggedIn: false, loading: true, error: null, profile: { username: "testuser", email: "", lastName: "", dateOfBirth: "", address: "", active: true } },
    });
    expect(screen.getByText("Saving...")).toBeTruthy();
  });
});
