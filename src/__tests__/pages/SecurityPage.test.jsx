import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../store/authSlice";
import registrationReducer from "../../store/registrationSlice";
import trainingsReducer from "../../store/trainingsSlice";
import SecurityPage from "../../pages/SecurityPage";

describe("SecurityPage", () => {
  it("should render the security form", () => {
    const store = configureStore({
      reducer: { auth: authReducer, registration: registrationReducer, trainings: trainingsReducer },
    });
    render(
      <Provider store={store}>
        <MemoryRouter>
          <SecurityPage />
        </MemoryRouter>
      </Provider>
    );
    expect(screen.getByText("Security")).toBeTruthy();
  });
});
