import { render, screen } from "@testing-library/react";
import BlogPage from "../../pages/BlogPage";

describe("BlogPage", () => {
  it("should render the Blog heading", () => {
    render(<BlogPage />);
    expect(screen.getByText("Blog")).toBeTruthy();
  });

  it("should render all three blog posts", () => {
    render(<BlogPage />);
    expect(screen.getByText("Aliqua Irure Tempor Lorem Occaecat Volup")).toBeTruthy();
    expect(screen.getByText("Commodo Deserunt Ipsum Occaecat Qui")).toBeTruthy();
    expect(screen.getByText("Deserunt Cccaecat Qui Amet Tempor Dolore")).toBeTruthy();
  });
});
