import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import StudentCard from "../../../components/joinUsStudent/JoinUsStudent";

describe("StudentCard component", () => {
  it("should render the heading", () => {
    render(
      <MemoryRouter>
        <StudentCard />
      </MemoryRouter>
    );
    expect(screen.getByText("Register as Student")).toBeTruthy();
  });

  it("should render the Join us link", () => {
    render(
      <MemoryRouter>
        <StudentCard />
      </MemoryRouter>
    );
    expect(screen.getByText("Join us")).toBeTruthy();
  });
});
