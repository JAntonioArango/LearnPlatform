import { render, screen } from "@testing-library/react";
import AboutUsPage from "../../pages/AboutUsPage";

describe("AboutUsPage", () => {
  it("should render the about us content", () => {
    render(<AboutUsPage />);
    expect(screen.getByText("About Us")).toBeTruthy();
  });
});
