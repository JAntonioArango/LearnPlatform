import "./MyAccountList.css";
import "../button/Button.css";
import "../miniProfile/MiniProfile.css";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import pfpGirl from "../../assets/pfpGirl.jpg";

function MyAccount() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { profile, loading, error } = useSelector((state) => state.auth);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState(profile);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSave() {
    const result = await dispatch(
      updateProfile({
        username: profile.username,
        profileData: {
          email: form.email,
          lastName: form.lastName,
          dateOfBirth: form.dateOfBirth,
          address: form.address,
          active: form.active,
        },
      }),
    );

    if (updateProfile.fulfilled.match(result)) {
      setEditMode(false);
    }
  }

  function handleCancel() {
    setForm(profile);
    setEditMode(false);
  }

  return (
    <div className="my-account">
      <div className="my-account-top">
        <div className="my-account-view">
          <h2 className="my-account-title">My profile</h2>

          <div className="my-account-photo-row">
            <img src={pfpGirl} alt="Profile" className="my-account-avatar" />
            <div>
              <p className="my-account-field-label">Status</p>
              <p
                className={`my-account-status${profile.active ? " my-account-status--active" : ""}`}
              >
                {profile.active ? "✓ Active" : "Inactive"}
              </p>
            </div>
          </div>

          <div className="my-account-fields">
            {[
              ["Username", profile.username],
              ["Last Name", profile.lastName],
              ["Date of birth", profile.dateOfBirth],
              ["Address", profile.address],
              ["Email", profile.email],
            ].map(([label, value]) => (
              <div key={label} className="my-account-field">
                <p className="my-account-field-label">{label}</p>
                <p className="my-account-field-value">{value}</p>
              </div>
            ))}
          </div>

          <div className="my-account-profile-actions">
            <button
              className="btn-primary my-account-edit-btn"
              onClick={() => {
                setForm(profile);
                setEditMode(true);
              }}
            >
              Edit profile
            </button>
            <Link
              to="/my-account/security"
              className="btn-secondary my-account-edit-btn"
            >
              Change Password
            </Link>
          </div>

          <div style={{ marginTop: "1rem" }}>
            <button
              className="btn-important my-account-cancel-btn"
              onClick={() => navigate("/my-account/delete")}
            >
              Delete Account
            </button>
          </div>
        </div>

        {editMode && (
          <div className="my-account-edit">
            <h2 className="my-account-title">Edit profile</h2>

            <div className="my-account-photo-upload">
              <p className="my-account-field-label">Profile photo</p>
              <div className="my-account-upload-row">
                <img
                  src={pfpGirl}
                  alt="Profile"
                  className="my-account-avatar"
                />
                <div className="my-account-upload-info">
                  <p className="my-account-upload-label">Upload your photo</p>
                  <p className="my-account-upload-hint">
                    Your photo should be in PNG or JPG format.
                  </p>
                  <div className="my-account-upload-actions">
                    <button className="btn-primary my-account-choose-btn">
                      Choose image
                    </button>
                    <button className="my-account-remove-btn">Remove</button>
                  </div>
                </div>
              </div>
            </div>

            {[
              { label: "Last name", name: "lastName", placeholder: "Black" },
              {
                label: "Date of birth",
                name: "dateOfBirth",
                placeholder: "01.01.2001",
              },
              {
                label: "Address",
                name: "address",
                placeholder: "123 Main Street...",
              },
              {
                label: "Email",
                name: "email",
                placeholder: "user@example.com",
              },
            ].map(({ label, name, placeholder }) => (
              <div key={name} className="textbox">
                <label className="label">{label}</label>
                <input
                  name={name}
                  value={form[name] || ""}
                  placeholder={placeholder}
                  onChange={handleChange}
                />
              </div>
            ))}

            <div className="my-account-active-row">
              <span className="label">Active</span>
              <button
                className={`profile-toggle${form.active ? " profile-toggle--on" : ""}`}
                onClick={() =>
                  setForm((prev) => ({ ...prev, active: !prev.active }))
                }
                aria-label="Toggle active"
              />
            </div>

            {error && <p className="error-text">{error}</p>}

            <div className="my-account-active-row">
              <button
                className="btn-important my-account-cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="btn-primary my-account-edit-btn"
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? "Saving..." : "Save changes"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="my-account-trainings-section">
        <h2 className="my-account-title">My Trainings</h2>
        <p className="my-account-trainings-text">
          The Training Section is interactive, allowing you to engage with
          trainers and fellow learners, participate in quizzes, and track your
          progress. All our courses are flexible and adaptable to your schedule
          and learning speed.
        </p>
        <Link to="/my-account/training" className="btn-primary">
          View trainings
        </Link>
      </div>
    </div>
  );
}

export default MyAccount;
