import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../store/authSlice";
import registrationReducer from "../../store/registrationSlice";
import trainingsReducer from "../../store/trainingsSlice";
import LoginPage from "../../pages/LoginPage";

jest.mock("react-google-recaptcha", () => {
  return function MockReCAPTCHA() {
    return <div data-testid="mock-recaptcha" />;
  };
});

describe("LoginPage", () => {
  it("should render the login form", () => {
    const store = configureStore({
      reducer: { auth: authReducer, registration: registrationReducer, trainings: trainingsReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByRole("heading", { name: "Sign In" })).toBeTruthy();
  });
});
