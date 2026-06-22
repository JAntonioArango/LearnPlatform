import "./Header.css";
import "../button/Button.css"
import { useState } from 'react';
import headerImage from '../../assets/headerImage.png';
import pfpMan from '../../assets/pfpMan.jpg';
import Navigation from '../navigation/Navigation';
import { Link } from "react-router-dom";

const navItems = [
    { label: 'Home',       href: '/', active: false  },
    { label: 'Blog',       href: '/blog', active: true  },
    { label: 'About Us',   href: '/about-us', active: false },
    { label: 'My Account', href: '/my-account', active: false },
];

function HeaderBar() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
            <header className="header-container">
                <button className="header-hamburguer" onClick={() => setMenuOpen(true)}>
                    &#8943;
                </button>
                <img src={headerImage} alt="Header Image" className="header-image" />
                <h1 className='header-title'>learn</h1>

                <Navigation items={navItems} />

                <div className="header-buttons">
                    <Link to="login" className="btn-sign-in btn-primary">Sign in</Link>
                    <Link to="join-us" className="btn-primary">Join us</Link>
                </div>           
            
            </header>

            {menuOpen && (
                <div className="mobile-overlay" onClick={() => setMenuOpen(false)}>
                    <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
                        
                        <div className="mobile-drawer-header">
                            <div className="mobile-user">
                                <img src={pfpMan} alt="Avatar" className="mobile-avatar" />
                                <div>
                                    <p className="mobile-username">John_12</p>
                                    <p className="mobile-email">John_12@gmail.com</p>
                                </div>
                            </div>
                            <button className="mobile-close" onClick={() => setMenuOpen(false)}>&#x2715;</button>
                        </div>
                        <Navigation items={navItems} mobile />
                    </div>
                </div>
            )}
        </>
    )
}

export default HeaderBar;
