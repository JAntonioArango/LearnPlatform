import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HeaderBar from "../../../components/header/Header";

describe("HeaderBar component", () => {
  it("should render the header title", () => {
    render(
      <MemoryRouter>
        <HeaderBar />
      </MemoryRouter>
    );
    expect(screen.getByText("learn")).toBeTruthy();
  });

  it("should render navigation links", () => {
    render(
      <MemoryRouter>
        <HeaderBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Home")).toBeTruthy();
    expect(screen.getByText("Blog")).toBeTruthy();
    expect(screen.getByText("About Us")).toBeTruthy();
    expect(screen.getByText("My Account")).toBeTruthy();
  });

  it("should render Sign in and Join us buttons", () => {
    render(
      <MemoryRouter>
        <HeaderBar />
      </MemoryRouter>
    );
    expect(screen.getByText("Sign in")).toBeTruthy();
    expect(screen.getByText("Join us")).toBeTruthy();
  });

  it("should open mobile menu when hamburger is clicked", () => {
    render(
      <MemoryRouter>
        <HeaderBar />
      </MemoryRouter>
    );
    const hamburger = screen.getByLabelText("Open menu");
    fireEvent.click(hamburger);
    expect(screen.getByText("John_12")).toBeTruthy();
    expect(screen.getByText("John_12@gmail.com")).toBeTruthy();
  });

  it("should close mobile menu when close button is clicked", () => {
    render(
      <MemoryRouter>
        <HeaderBar />
      </MemoryRouter>
    );
    const hamburger = screen.getByLabelText("Open menu");
    fireEvent.click(hamburger);
    expect(screen.getByText("John_12")).toBeTruthy();

    const closeButton = screen.getByText("✕");
    fireEvent.click(closeButton);
    expect(screen.queryByText("John_12")).toBeNull();
  });
});
