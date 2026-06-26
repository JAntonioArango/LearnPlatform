import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NotFoundPage from "../../pages/NotFoundPage";

describe("NotFoundPage", () => {
  it("should render 404 heading", () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );
    expect(screen.getByText("404 - Page Not Found")).toBeTruthy();
  });

  it("should render a link to go back home", () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );
    const link = screen.getByText("Go back home");
    expect(link.getAttribute("href")).toBe("/");
  });
});
