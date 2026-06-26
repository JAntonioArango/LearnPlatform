import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import AddTraining from "../../../components/addTraining/AddTraining";

jest.mock("react-toastify", () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: { success: jest.fn() },
}));

describe("AddTraining component", () => {
  function renderComponent() {
    return render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MemoryRouter>
          <AddTraining />
        </MemoryRouter>
      </LocalizationProvider>,
    );
  }

  it("should render Add passed training heading", () => {
    renderComponent();
    expect(screen.getByText("Add passed training")).toBeTruthy();
  });

  it("should render breadcrumb navigation", () => {
    renderComponent();
    expect(screen.getByText("My Account")).toBeTruthy();
    expect(screen.getByText("Trainings")).toBeTruthy();
    expect(screen.getByText("Add training")).toBeTruthy();
  });

  it("should render form fields", () => {
    renderComponent();
    expect(screen.getByText("Name")).toBeTruthy();
    expect(screen.getByText("Duration")).toBeTruthy();
    expect(screen.getByText("Type")).toBeTruthy();
    expect(screen.getByText("Description")).toBeTruthy();
  });

  it("should render trainer search", () => {
    renderComponent();
    expect(screen.getByText("Add trainers")).toBeTruthy();
    expect(screen.getByPlaceholderText("Search trainers")).toBeTruthy();
  });

  it("should render Cancel and Add buttons", () => {
    renderComponent();
    expect(screen.getByText("Cancel")).toBeTruthy();
    expect(screen.getByText("Add")).toBeTruthy();
  });

  it("should show trainer dropdown when search input is focused", () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText("Search trainers");
    fireEvent.focus(searchInput);
    expect(screen.getByText("John Doe")).toBeTruthy();
    expect(screen.getByText("Anna Smith")).toBeTruthy();
  });

  it("should filter trainers when typing in search", () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText("Search trainers");
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: "John" } });
    expect(screen.getByText("John Doe")).toBeTruthy();
    expect(screen.queryByText("Anna Smith")).toBeNull();
  });

  it("should select a trainer from dropdown", () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText("Search trainers");
    fireEvent.focus(searchInput);
    fireEvent.click(screen.getByText("John Doe"));
    expect(searchInput.value).toBe("John Doe");
  });

  it("should show 'No trainers found' when search has no matches", () => {
    renderComponent();
    const searchInput = screen.getByPlaceholderText("Search trainers");
    fireEvent.focus(searchInput);
    fireEvent.change(searchInput, { target: { value: "zzzzz" } });
    expect(screen.getByText("No trainers found")).toBeTruthy();
  });

  it("should render training type options", () => {
    renderComponent();
    expect(screen.getByText("Yoga")).toBeTruthy();
    expect(screen.getByText("Pilates")).toBeTruthy();
    expect(screen.getByText("Crossfit")).toBeTruthy();
  });
});
