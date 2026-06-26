import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../store/authSlice";
import registrationReducer from "../../store/registrationSlice";
import trainingsReducer from "../../store/trainingsSlice";
import RegistrationTrainerPage from "../../pages/RegistrationTrainerPage";

describe("RegistrationTrainerPage", () => {
  it("should render the registration trainer form", () => {
    const store = configureStore({
      reducer: { auth: authReducer, registration: registrationReducer, trainings: trainingsReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <RegistrationTrainerPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Trainer")).toBeTruthy();
  });
});
