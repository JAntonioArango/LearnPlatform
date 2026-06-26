import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import FooterBar from "../../../components/footer/Footer";

describe("FooterBar component", () => {
  it("should render the footer logo text", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByText("learn")).toBeTruthy();
  });

  it("should render Product column", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Product")).toBeTruthy();
    expect(screen.getByText("Features")).toBeTruthy();
    expect(screen.getByText("Pricing")).toBeTruthy();
  });

  it("should render Resources column", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Resources")).toBeTruthy();
    expect(screen.getByText("User guides")).toBeTruthy();
  });

  it("should render Company column", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Company")).toBeTruthy();
    expect(screen.getByText("About us")).toBeTruthy();
  });

  it("should render newsletter section", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Subscribe to our newsletter")).toBeTruthy();
    expect(screen.getByPlaceholderText("Input your email")).toBeTruthy();
  });

  it("should render social media icons", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    expect(screen.getByAltText("Twitter")).toBeTruthy();
    expect(screen.getByAltText("Facebook")).toBeTruthy();
    expect(screen.getByAltText("Youtube")).toBeTruthy();
  });

  it("should allow changing language", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    const select = screen.getByDisplayValue("English");
    fireEvent.change(select, { target: { value: "spanish" } });
    expect(select.value).toBe("spanish");
  });

  it("should allow typing email", () => {
    render(
      <MemoryRouter>
        <FooterBar />
      </MemoryRouter>
    );
    const input = screen.getByPlaceholderText("Input your email");
    fireEvent.change(input, { target: { value: "test@test.com" } });
    expect(input.value).toBe("test@test.com");
  });
});
