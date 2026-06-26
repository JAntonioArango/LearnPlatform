import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import TrainerCard from "../../../components/joinUsTrainer/JoinUsTrainer";

describe("TrainerCard component", () => {
  it("should render the heading", () => {
    render(
      <MemoryRouter>
        <TrainerCard />
      </MemoryRouter>
    );
    expect(screen.getByText("Register as Trainer")).toBeTruthy();
  });

  it("should render the Join us link", () => {
    render(
      <MemoryRouter>
        <TrainerCard />
      </MemoryRouter>
    );
    expect(screen.getByText("Join us")).toBeTruthy();
  });
});
