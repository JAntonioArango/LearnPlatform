import "./LoginForm.css";
import { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import eyeSlash from '../../assets/eyeSlash.svg';
import user from '../../assets/user.svg';
import lock from '../../assets/lock.svg';

function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [captchaToken, setCaptchaToken] = useState(null);
    const captchaRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!captchaToken) {
            alert("Please complete the captcha");
            return;
        }

        console.log("Form submitted with token:", captchaToken);
        console.log('Logging in with: ', { username, password });
        
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h3 className="login-title">Sign In</h3>
                <p className="login-subtitle">Welcome back</p>
                <form onSubmit={handleSubmit}>
                    <div className="credentials">                  
                        
                        <div className="textbox">
                            <label htmlFor="username" className="label">User name</label>
                            <div className="input-wrapper" >  
                                <img src={user} alt="User" className="input-icon-left" />                        
                                <input
                                    type="text"
                                    id="username"
                                    placeholder="Enter ema"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required

                                />
                            </div>
                        </div>
                        <div className="textbox">
                            <label htmlFor="password" className="label">Password</label>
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
                                <img src={eyeSlash} alt="Eye Slash" className="input-icon-right" />
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                        Sign In
                    </button>
                    <p className="or-text">OR</p>
                    <footer className="text">
                        Don't have an account? 
                        <a className="sign-text" href="/register"> Sign up</a>
                    </footer>

                    <div className="centerCaptcha" >
                        <ReCAPTCHA
                        ref={captchaRef}
                        size="normal"
                        /* Hardcoded site key for development purposes only */
                        sitekey="6LfFThYtAAAAAGsNNoboaRimvCJgB3Dl93tDid91"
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
