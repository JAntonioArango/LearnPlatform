import "./DatePicker.css";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

export default function MyDatePicker({ label, value, onChange }) {
  return <DatePicker label={label} value={value} onChange={onChange} />;
}
