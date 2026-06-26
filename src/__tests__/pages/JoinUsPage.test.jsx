import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import JoinUsPage from "../../pages/JoinUsPage";

describe("JoinUsPage", () => {
  it("should render the Join Us heading", () => {
    render(
      <MemoryRouter>
        <JoinUsPage />
      </MemoryRouter>
    );
    expect(screen.getByRole("heading", { name: "Join Us" })).toBeTruthy();
  });

  it("should render student and trainer cards", () => {
    render(
      <MemoryRouter>
        <JoinUsPage />
      </MemoryRouter>
    );
    expect(screen.getByText("Register as Student")).toBeTruthy();
    expect(screen.getByText("Register as Trainer")).toBeTruthy();
  });
});
