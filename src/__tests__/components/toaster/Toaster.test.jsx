import { render, screen } from "@testing-library/react";
import Toaster from "../../../components/toaster/Toaster";

jest.mock("react-toastify", () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: { success: jest.fn() },
}));

describe("Toaster component", () => {
  it("should render the Add training button", () => {
    render(<Toaster />);
    expect(screen.getByText("Add training")).toBeTruthy();
  });
});
