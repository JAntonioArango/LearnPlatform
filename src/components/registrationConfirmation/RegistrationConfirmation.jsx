import "./RegistrationConfirmation.css";
import { useSelector } from "react-redux";
import { useLocation, Link } from "react-router-dom";
import checkIcon from "../../assets/checkIcon.svg";

function RegistrationConfirmation() {
  const location = useLocation();
  const role = location.state?.role;

  const student = useSelector((state) => state.registration.student);
  const trainer = useSelector((state) => state.registration.trainer);

  const user = role === "trainer" ? trainer : student;
  const userName = `${user.firstName}_${role === "trainer" ? "tr" : "st"}`;

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <h3 className="login-title">Registration</h3>
        <img src={checkIcon} alt="Check" className="check-icon" />
        <p className="confirmation-text">
          Congratulations, you have successfully registered with Learn Platform!
          Here is your credentials that you can change in your account
        </p>

        <div className="confirmation-field">
          <span className="confirmation-label">User name</span>
          <span className="confirmation-value">{userName}</span>
        </div>

        <div className="confirmation-field">
          <span className="confirmation-label">Password</span>
          <span className="confirmation-value">qwerty12345</span>
        </div>

        <Link to="/my-account" className="btn-primary confirmation-btn">
          My account
        </Link>
      </div>
    </div>
  );
}

export default RegistrationConfirmation;
