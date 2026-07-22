import "./LoginForm.css";
import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import eyeSlash from "../../assets/eyeSlash.svg";
import user from "../../assets/user.svg";
import lock from "../../assets/lock.svg";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";

// Google's official test key always passes and works on any domain. Only for testing
const RECAPTCHA_TEST_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
const RECAPTCHA_SITE_KEY =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY || RECAPTCHA_TEST_KEY;

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captchaToken, setCaptchaToken] = useState(null);
  const captchaRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaToken) {
      alert("Please complete the captcha");
      return;
    }

    const result = await dispatch(loginUser({ username, password }));

    if (loginUser.fulfilled.match(result)) {
      navigate("/");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h3 className="login-title">Sign In</h3>
        <p className="login-subtitle">Welcome back</p>
        <form onSubmit={handleSubmit}>
          <div className="credentials">
            <div className="textbox">
              <label htmlFor="username" className="label">
                User name
              </label>
              <div className="input-wrapper">
                <img src={user} alt="User" className="input-icon-left" />
                <input
                  type="text"
                  id="username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="textbox">
              <label htmlFor="password" className="label">
                Password
              </label>
              <div className="input-wrapper">
                <img src={lock} alt="Lock" className="input-icon-left" />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <img
                  src={eyeSlash}
                  alt="Eye Slash"
                  className="input-icon-right"
                />
              </div>
            </div>
          </div>

          {error && <p className="error-text">{error}</p>}

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%" }}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p className="or-text">OR</p>
          <footer className="text">
            Don't have an account?
            <a className="sign-text" href="/join-us">
              {" "}
              Sign up
            </a>
          </footer>

          <div className="centerCaptcha">
            <ReCAPTCHA
              ref={captchaRef}
              size="normal"
              sitekey={RECAPTCHA_SITE_KEY}
              onChange={(token) => setCaptchaToken(token)}
              onExpired={() => setCaptchaToken(null)}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
