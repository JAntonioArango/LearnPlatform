import { render, screen } from "@testing-library/react";
import BasicTable from "../../../components/table/Table";

describe("BasicTable component", () => {
  it("should render the Results heading", () => {
    render(<BasicTable />);
    expect(screen.getByText("Results")).toBeTruthy();
  });

  it("should render table column headers", () => {
    render(<BasicTable />);
    expect(screen.getByText("DATE")).toBeTruthy();
    expect(screen.getByText("TRAINIG NAME")).toBeTruthy();
    expect(screen.getByText("TYPE")).toBeTruthy();
    expect(screen.getByText("STUDENT NAME")).toBeTruthy();
    expect(screen.getByText("DURATION")).toBeTruthy();
  });

  it("should render training data rows", () => {
    render(<BasicTable />);
    expect(screen.getByText("JavaScript Course")).toBeTruthy();
    expect(screen.getByText("Marta Black")).toBeTruthy();
  });
});
