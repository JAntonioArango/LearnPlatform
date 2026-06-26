import { render, screen } from "@testing-library/react";
import AboutUs from "../../../components/aboutUs/AboutUs";

describe("AboutUs component", () => {
  it("should render heading", () => {
    render(<AboutUs />);
    expect(screen.getByText("About Us")).toBeTruthy();
  });

  it("should render description text", () => {
    render(<AboutUs />);
    expect(screen.getByText(/Welcome to the 'About Us' section/)).toBeTruthy();
  });

  it("should render the image", () => {
    render(<AboutUs />);
    expect(screen.getByAltText("Home Image")).toBeTruthy();
  });
});
