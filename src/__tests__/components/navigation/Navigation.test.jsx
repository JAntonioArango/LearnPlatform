import { render, screen } from "@testing-library/react";
import Navigation from "../../../components/navigation/Navigation";

describe("Navigation component", () => {
  const items = [
    { label: "Home", href: "/", active: true },
    { label: "Blog", href: "/blog", active: false },
    { label: "Mobile Only", href: "/mobile", active: false, mobileOnly: true },
  ];

  it("should render navigation items", () => {
    render(<Navigation items={items} />);
    expect(screen.getByText("Home")).toBeTruthy();
    expect(screen.getByText("Blog")).toBeTruthy();
  });

  it("should filter mobileOnly items in desktop mode", () => {
    render(<Navigation items={items} mobile={false} />);
    expect(screen.queryByText("Mobile Only")).toBeNull();
  });

  it("should show mobileOnly items in mobile mode", () => {
    render(<Navigation items={items} mobile={true} />);
    expect(screen.getByText("Mobile Only")).toBeTruthy();
  });
});
