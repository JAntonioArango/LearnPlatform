import "./Footer.css";
import { useState } from 'react';
import headerImage from '../../assets/headerImage.png';
import downArrowIcon from '../../assets/downArrowIcon.svg';
import twitterIcon from '../../assets/twitter.svg';
import facebookIcon from '../../assets/facebook.svg';
import youtubeIcon from '../../assets/youtube.svg';
import mailIcon from '../../assets/mail.svg';
import { Link } from "react-router-dom";

function FooterBar() {
    const [language, setLanguage] = useState("english");
    const [email, setEmail] = useState("");

    return (
        <footer className="footer-container">

            <div className="footer-top">

                <div className="footer-logo">
                    <img src={headerImage} alt="Learn logo" className="header-image" />
                    <span className="header-title">learn</span>
                </div>

                <div className="footer-col">
                    <h3 className="footer-col-title">Product</h3>
                    <a href="#" className="footer-link">Features</a>
                    <a href="#" className="footer-link">Pricing</a>
                </div>

                <div className="footer-col">
                    <h3 className="footer-col-title">Resources</h3>
                    <Link to="/blog" className="footer-link">Blog</Link>
                    <a href="#" className="footer-link">User guides</a>
                    <a href="#" className="footer-link">Webinars</a>
                </div>

                <div className="footer-col">
                    <h3 className="footer-col-title">Company</h3>
                    <Link to="/about-us" className="footer-link">About us</Link>
                    <a href="#" className="footer-link">Contacts us</a>
                </div>

            </div>

            <div className="footer-divider" />

            <div className="footer-bottom">

                <div className="footer-language">
                    <div className="dropdown-button">
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                        >
                            <option value="english">English</option>
                            <option value="spanish">Spanish</option>
                        </select>
                        <img src={downArrowIcon} alt="Dropdown Icon" className="dropdown-arrow" />
                    </div>
                </div>

                <p className="footer-legal">
                    © 2023 Learn, Inc.&nbsp;&nbsp;•&nbsp;&nbsp;<a href="#" className="footer-legal-link">Privacy</a>&nbsp;•&nbsp;<a href="#" className="footer-legal-link">Terms</a>
                </p>

                <div className="footer-socials">
                    <a href="#" className="footer-social-link">
                        <img src={twitterIcon} alt="Twitter" className="footer-social-icon" />
                    </a>
                    <a href="#" className="footer-social-link">
                        <img src={facebookIcon} alt="Facebook" className="footer-social-icon" />
                    </a>
                    <a href="#" className="footer-social-link">
                        <img src={youtubeIcon} alt="Youtube" className="footer-social-icon" />
                    </a>
                </div>

            </div>

            <div className="footer-newsletter">
                <h3 className="footer-newsletter-title">Subscribe to our newsletter</h3>
                <p className="footer-newsletter-subtitle">For product announcements and exclusive insights</p>
                <div className="footer-email-row">
                    <div className="footer-input-wrapper">
                        <img src={mailIcon} alt="Mail" className="input-icon-left" />
                        <input
                            type="email"
                            className="footer-email-input"
                            placeholder="Input your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                
                    </div>
                    <button className="btn-primary footer-subscribe-btn">Subscribe</button>
                </div>
            </div>

            <p className="footer-legal-mobile">
                © 2023 Learn, Inc.&nbsp;&nbsp;•&nbsp;&nbsp;<a href="#" className="footer-legal-link">Privacy</a>&nbsp;•&nbsp;<a href="#" className="footer-legal-link">Terms</a>
            </p> 

        </footer>
    );
}

export default FooterBar;
