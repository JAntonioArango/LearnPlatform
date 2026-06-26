import { render, screen } from "@testing-library/react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import MyDatePicker from "../../../components/datePicker/DatePicker";

describe("MyDatePicker component", () => {
  it("should render the date picker", () => {
    const { container } = render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MyDatePicker label="Start Date" value={null} onChange={() => {}} />
      </LocalizationProvider>
    );
    expect(container.querySelector(".MuiFormControl-root")).toBeTruthy();
  });

  it("should render the calendar icon button", () => {
    render(
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MyDatePicker label="Start Date" value={null} onChange={() => {}} />
      </LocalizationProvider>
    );
    expect(screen.getByLabelText("Choose date")).toBeTruthy();
  });
});
