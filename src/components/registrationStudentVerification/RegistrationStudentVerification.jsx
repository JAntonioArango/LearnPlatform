import "./RegistrationStudentVerification.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "../../store/authSlice";
import studentImage from "../../assets/studentImage.png";
import MyDatePicker from "../datePicker/DatePicker";
import dayjs from "dayjs";

const DEFAULT_PASSWORD = "qwerty12345";

const RegistrationStudentVerification = () => {
  const student = useSelector((state) => state.registration.student);
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      registerUser({
        username: student.firstName,
        password: DEFAULT_PASSWORD,
        email: student.email,
        lastName: student.lastName,
        dateOfBirth: student.dateOfBirth,
        address: student.address,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      const loginResult = await dispatch(
        loginUser({ username: student.firstName, password: DEFAULT_PASSWORD }),
      );
      if (loginUser.fulfilled.match(loginResult)) {
        navigate("/registration-confirmation", { state: { role: "student" } });
      }
    }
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

          {error && <p className="error-text">{error}</p>}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%" }}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationStudentVerification;
