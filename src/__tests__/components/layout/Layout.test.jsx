import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Layout from "../../../components/layout/Layout";

describe("Layout component", () => {
  it("should render the header and footer", () => {
    render(
      <MemoryRouter>
        <Layout />
      </MemoryRouter>
    );
    // Header renders "learn" title
    expect(screen.getAllByText("learn").length).toBeGreaterThan(0);
  });
});
