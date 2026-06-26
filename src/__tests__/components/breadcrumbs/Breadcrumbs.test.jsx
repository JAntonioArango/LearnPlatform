import { render, screen } from "@testing-library/react";
import Breadcrumbs from "../../../components/breadcrumbs/Breadcrumbs";

describe("Breadcrumbs component", () => {
  it("should render all breadcrumb items", () => {
    render(<Breadcrumbs />);
    expect(screen.getByText("My Account")).toBeTruthy();
    expect(screen.getByText("Trainings")).toBeTruthy();
    expect(screen.getByText("Add training")).toBeTruthy();
  });

  it("should render links for non-last items", () => {
    render(<Breadcrumbs />);
    const myAccountLink = screen.getByText("My Account");
    expect(myAccountLink.tagName).toBe("A");
  });

  it("should render last item as plain text", () => {
    render(<Breadcrumbs />);
    const addTraining = screen.getByText("Add training");
    expect(addTraining.tagName).toBe("SPAN");
  });
});
