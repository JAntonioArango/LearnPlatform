import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AddTrainingPage from "../../pages/AddTrainingPage";

jest.mock("react-toastify", () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: { success: jest.fn() },
}));

describe("AddTrainingPage", () => {
  it("should render the add training form", () => {
    render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MemoryRouter>
          <AddTrainingPage />
        </MemoryRouter>
      </LocalizationProvider>
    );
    expect(screen.getByText("Add passed training")).toBeTruthy();
  });
});
