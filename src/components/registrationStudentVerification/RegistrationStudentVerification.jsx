import "./RegistrationStudentVerification.css";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import studentImage from "../../assets/studentImage.png";
import MyDatePicker from "../datePicker/DatePicker";
import dayjs from "dayjs";

const RegistrationStudentVerification = () => {
  const student = useSelector((state) => state.registration.student);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/registration-confirmation", { state: { role: "student" } });
  };

  return (
    <div className="registration-container">
      <h1 className="registration-title">Registration</h1>
      <p className="registration-subtitle">Student</p>

      <div className="registration-body">
        <div className="registration-image">
          <img src={studentImage} alt="Student" />
        </div>

        <form className="registration-form" onSubmit={handleSubmit}>
          <div className="textbox-verification">
            <label className="label">First Name</label>
            <input type="text" value={student.firstName} readOnly />
          </div>

          <div className="textbox-verification">
            <label className="label">Last Name</label>
            <input type="text" value={student.lastName} readOnly />
          </div>

          <div className="textbox-verification">
            <label className="label">Email</label>
            <input type="email" value={student.email} readOnly />
          </div>

          <div className="textbox-verification">
            <label className="label">Date of Birth (optional)</label>
            <MyDatePicker
              label="Select Date"
              value={student.dateOfBirth ? dayjs(student.dateOfBirth) : null}
              onChange={() => {}}
            />
          </div>

          <div className="textbox-verification">
            <label className="label">Address (optional)</label>
            <input type="text" value={student.address} readOnly />
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%" }}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationStudentVerification;
