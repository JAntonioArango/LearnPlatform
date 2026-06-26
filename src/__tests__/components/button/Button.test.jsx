import { render, screen } from "@testing-library/react";
import { ButtonPrime, ButtonSecondary, ButtonImportant } from "../../../components/button/Button";

describe("Button components", () => {
  it("should render ButtonPrime", () => {
    render(<ButtonPrime />);
    expect(screen.getByText("Button Prime")).toBeTruthy();
  });

  it("should render ButtonSecondary", () => {
    render(<ButtonSecondary />);
    expect(screen.getByText("Button Secondary")).toBeTruthy();
  });

  it("should render ButtonImportant", () => {
    render(<ButtonImportant />);
    expect(screen.getByText("Button Important")).toBeTruthy();
  });
});
