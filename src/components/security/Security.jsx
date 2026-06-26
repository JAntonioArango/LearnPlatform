import "./Security.css";
import "../button/Button.css";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changePassword } from "../../store/authSlice";
import eyeSlash from "../../assets/eyeSlash.svg";
import lock from "../../assets/lock.svg";

function Security() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const dispatch = useDispatch();
  const { loading, error, profile } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage("");

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    const result = await dispatch(
      changePassword({
        username: profile.username,
        currentPassword,
        newPassword,
      }),
    );

    if (changePassword.fulfilled.match(result)) {
      setSuccessMessage("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  const handleCancel = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSuccessMessage("");
  };

  return (
    <div className="security-container">
      <h2 className="security-title">Security</h2>

      <div className="security-body">
        <div className="security-sidebar">
          <div className="security-sidebar-item">
            <img src={lock} alt="Lock" className="security-sidebar-icon" />
            <span>Change Password</span>
          </div>
        </div>

        <div className="security-card">
          <form onSubmit={handleSubmit}>
            <div className="security-field">
              <label className="security-label">Current password</label>
              <div className="security-input-wrapper">
                <input
                  type="password"
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                />
                <img
                  src={eyeSlash}
                  alt="Toggle visibility"
                  className="security-eye-icon"
                />
              </div>
            </div>

            <div className="security-field">
              <label className="security-label">New password</label>
              <div className="security-input-wrapper">
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
                <img
                  src={eyeSlash}
                  alt="Toggle visibility"
                  className="security-eye-icon"
                />
              </div>
            </div>

            <div className="security-field">
              <label className="security-label">Confirm new password</label>
              <div className="security-input-wrapper">
                <input
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <img
                  src={eyeSlash}
                  alt="Toggle visibility"
                  className="security-eye-icon"
                />
              </div>
            </div>

            {error && <p className="error-text">{error}</p>}
            {successMessage && <p className="success-text">{successMessage}</p>}

            <div className="security-actions">
              <button
                type="button"
                className="security-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary change-password-button"
                disabled={loading}
              >
                {loading ? "Saving..." : "Change password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Security;
