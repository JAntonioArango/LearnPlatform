import "./Table.css";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";

function createData(date, trainingName, type, studentName, duration) {
  return { date, trainingName, type, studentName, duration };
}

const rows = [
  createData(
    "12.03.2023",
    "JavaScript Course",
    "Webinar",
    "Marta Black",
    "15 d",
  ),
  createData("12.03.2023", "Course 2", "Webinar", "Student 1", "10 d"),
  createData("12.03.2023", "Course 3", "Webinar", "Student 2", "2 d"),
  createData("12.03.2023", "Course 4", "", "Student 3", ""),
  createData("12.03.2023", "Course 5", "", "", ""),
];

export default function BasicTable() {
  return (
    <div className="table-wrapper">
      <h1 className="table-title">Results</h1>

      <TableContainer component={Paper} className="table-container">
        <Table sx={{ minWidth: 650 }} aria-label="training table">
          <TableHead>
            <TableRow className="table-head-row">
              {["DATE", "TRAINIG NAME", "TYPE", "STUDENT NAME", "DURATION"].map(
                (col) => (
                  <TableCell key={col} className="table-head-cell">
                    {col}
                  </TableCell>
                ),
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={`${row.date}-${row.trainingName}`}
                className={`table-body-row${index % 2 ? " gray-row" : ""}`}
              >
                <TableCell className="table-cell">{row.date}</TableCell>

                <TableCell className="table-cell-bold">
                  {row.trainingName}
                </TableCell>

                <TableCell className="table-cell-regular">
                  {row.type && (
                    <Chip
                      label={row.type}
                      size="small"
                      className="table-chip"
                    />
                  )}
                </TableCell>

                <TableCell className="table-cell-regular">
                  {row.studentName}
                </TableCell>

                <TableCell className="table-cell-regular">
                  {row.duration}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
