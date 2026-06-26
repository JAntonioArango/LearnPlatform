import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import authReducer from "../../../store/authSlice";
import registrationReducer from "../../../store/registrationSlice";
import trainingsReducer from "../../../store/trainingsSlice";
import Trainings from "../../../components/trainings/Trainings";

jest.mock("react-toastify", () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: { success: jest.fn() },
}));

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

describe("Trainings component", () => {
  it("should render Trainings heading", () => {
    renderWithProviders(<Trainings />);
    expect(screen.getByRole("heading", { name: "Trainings" })).toBeTruthy();
  });

  it("should render search section", () => {
    renderWithProviders(<Trainings />);
    expect(screen.getByText("Search Tranings")).toBeTruthy();
    expect(screen.getByText("Trainer name")).toBeTruthy();
    expect(screen.getByText("Specialization")).toBeTruthy();
  });

  it("should render Add training link", () => {
    renderWithProviders(<Trainings />);
    expect(screen.getByText("Add training")).toBeTruthy();
  });

  it("should render Search button", () => {
    renderWithProviders(<Trainings />);
    expect(screen.getByText("Search")).toBeTruthy();
  });

  it("should render the results table", () => {
    renderWithProviders(<Trainings />);
    expect(screen.getByText("Results")).toBeTruthy();
  });
});
