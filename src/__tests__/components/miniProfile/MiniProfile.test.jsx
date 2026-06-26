import { render, screen } from "@testing-library/react";
import ProfileMenu from "../../../components/miniProfile/MiniProfile";

describe("ProfileMenu component", () => {
  it("should render the username", () => {
    render(<ProfileMenu />);
    expect(screen.getByText("Marta_st")).toBeTruthy();
  });

  it("should render the email", () => {
    render(<ProfileMenu />);
    expect(screen.getByText("marta_12334@gmail.com")).toBeTruthy();
  });

  it("should render My Account link", () => {
    render(<ProfileMenu />);
    expect(screen.getByText("My Account")).toBeTruthy();
  });

  it("should render Night mode toggle", () => {
    render(<ProfileMenu />);
    expect(screen.getByText("Night mode")).toBeTruthy();
    expect(screen.getByLabelText("Toggle night mode")).toBeTruthy();
  });

  it("should render Sign out link", () => {
    render(<ProfileMenu />);
    expect(screen.getByText("Sign out")).toBeTruthy();
  });
});
