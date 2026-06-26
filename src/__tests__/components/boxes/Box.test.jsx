import { render, screen } from "@testing-library/react";
import Box from "../../../components/boxes/Box";

describe("Box component", () => {
  const props = {
    image: "test.png",
    alt: "Test Image",
    category: "Technology",
    title: "Test Title",
    date: "June 2026",
    readTime: "5 min read",
  };

  it("should render box with all props", () => {
    render(<Box {...props} />);
    expect(screen.getByText("Technology")).toBeTruthy();
    expect(screen.getByText("Test Title")).toBeTruthy();
    expect(screen.getByText("June 2026")).toBeTruthy();
    expect(screen.getByText("5 min read")).toBeTruthy();
    expect(screen.getByAltText("Test Image")).toBeTruthy();
  });
});
