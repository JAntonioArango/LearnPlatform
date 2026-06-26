import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "../../../components/home/Home";

describe("Home component", () => {
  it("should render the heading", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText("Let's start learning")).toBeTruthy();
  });

  it("should render the welcome text", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText(/Welcome to Learn Platform/)).toBeTruthy();
  });

  it("should render the Join us link", () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    const link = screen.getByRole("link", { name: "Join us" });
    expect(link.getAttribute("href")).toBe("/join-us");
  });
});
