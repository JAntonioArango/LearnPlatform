import { useState, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';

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

        console.log("Form submitted with tiken:", captchaToken);
        console.log('Logging in with: ', { username, password });
        
    };

    return (
        <div className="container d-flex justify-content-center text-start align-items-center vh-100">
            <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
                <h3 className="card-title text-center mb-4">Sign in</h3>
                <p className="text-center">Welcome back</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3 text-start">
                        <label htmlFor="username" className="form-label">User name</label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required

                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                        Sign in
                    </button>
                    <p className="text-center">Or</p>
                    <footer className="text-center">
                        Don't have an account? 
                        <a href="/register"> Sign up</a>
                    </footer>

                    <div classname="mb-3 text-center" >
                        <ReCAPTCHA
                        ref={captchaRef}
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
