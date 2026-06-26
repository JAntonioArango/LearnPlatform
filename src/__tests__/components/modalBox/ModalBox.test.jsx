import { render, screen } from "@testing-library/react";
import ModalBox from "../../../components/modalBox/ModalBox";

describe("ModalBox component", () => {
  const defaultProps = {
    open: true,
    onConfirm: jest.fn(),
    onCancel: jest.fn(),
    loading: false,
  };

  it("should render modal title", () => {
    render(<ModalBox {...defaultProps} />);
    expect(screen.getByText("Profile Deletion Confirmation")).toBeTruthy();
  });

  it("should render Cancel and Confirm buttons", () => {
    render(<ModalBox {...defaultProps} />);
    expect(screen.getByText("Cancel")).toBeTruthy();
    expect(screen.getByText("Confirm")).toBeTruthy();
  });

  it("should show 'Deleting...' when loading", () => {
    render(<ModalBox {...defaultProps} loading={true} />);
    expect(screen.getByText("Deleting...")).toBeTruthy();
  });
});
