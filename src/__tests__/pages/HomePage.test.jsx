import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HomePage from "../../pages/HomePage";

describe("HomePage", () => {
  it("should render the home page content", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    expect(screen.getByText("Let's start learning")).toBeTruthy();
  });

  it("should render Join us link", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );
    expect(screen.getByText("Join us", { selector: "a" })).toBeTruthy();
  });
});
