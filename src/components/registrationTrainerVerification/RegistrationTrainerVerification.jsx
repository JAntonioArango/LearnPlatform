import "./RegistrationTrainerVerification.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from "../../store/authSlice";
import trainertImage from "../../assets/trainerImage.png";
import downArrowIcon from "../../assets/downArrowIcon.svg";

const DEFAULT_PASSWORD = "qwerty12345";

const RegistrationTrainerVerification = () => {
  const trainer = useSelector((state) => state.registration.trainer);
  const { loading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      registerUser({
        username: trainer.firstName,
        password: DEFAULT_PASSWORD,
        email: trainer.email,
        lastName: trainer.lastName,
      }),
    );

    if (registerUser.fulfilled.match(result)) {
      const loginResult = await dispatch(
        loginUser({ username: trainer.firstName, password: DEFAULT_PASSWORD }),
      );
      if (loginUser.fulfilled.match(loginResult)) {
        navigate("/registration-confirmation", { state: { role: "trainer" } });
      }
    }
  };

  return (
    <div className="registration-container">
      <h1 className="registration-title">Registration</h1>
      <p className="registration-subtitle">Trainer</p>

      <div className="registration-body">
        <div className="registration-image">
          <img src={trainertImage} alt="Trainer" />
        </div>

        <form className="registration-form" onSubmit={handleSubmit}>
          <div className="textbox-verification">
            <label className="label">First Name</label>
            <input type="text" value={trainer.firstName} readOnly />
          </div>

          <div className="textbox-verification">
            <label className="label">Last Name</label>
            <input type="text" value={trainer.lastName} readOnly />
          </div>

          <div className="textbox-verification">
            <label className="label">Email</label>
            <input type="email" value={trainer.email} readOnly />
          </div>

          <div className="dropdown-verification">
            <label className="label">Specialization</label>
            <div className="dropdown-button">
              <select
                value={trainer.specialization}
                onChange={() => {}}
                disabled
              >
                <option value="">Please select</option>
                <option value="math">Mathematics</option>
                <option value="science">Science</option>
                <option value="history">History</option>
                <option value="arts">Arts</option>
              </select>
              <img
                src={downArrowIcon}
                alt="Dropdown Icon"
                className="dropdown-arrow"
              />
            </div>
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

export default RegistrationTrainerVerification;
