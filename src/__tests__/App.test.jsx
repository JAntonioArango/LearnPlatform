import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../store/authSlice";
import registrationReducer from "../store/registrationSlice";
import trainingsReducer from "../store/trainingsSlice";
import App from "../App";

jest.mock("react-google-recaptcha", () => {
  return function MockReCAPTCHA() {
    return <div data-testid="mock-recaptcha" />;
  };
});

jest.mock("react-toastify", () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: { success: jest.fn() },
}));

function renderApp(route = "/") {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      registration: registrationReducer,
      trainings: trainingsReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
}

describe("App component", () => {
  it("should render the home page on / route", () => {
    renderApp("/");
    expect(screen.getByText("Let's start learning")).toBeTruthy();
  });

  it("should render the about us page", () => {
    renderApp("/about-us");
    expect(screen.getByRole("heading", { name: "About Us" })).toBeTruthy();
  });

  it("should render the 404 page for unknown route", () => {
    renderApp("/unknown-route");
    expect(screen.getByText("404 - Page Not Found")).toBeTruthy();
  });
});
