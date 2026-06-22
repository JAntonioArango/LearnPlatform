import "./MiniProfile.css";
import { useState } from 'react';
import pfpGirl from '../../assets/pfpGirl.jpg';
import moonIcon from '../../assets/moonIcon.svg';
import userIcon from '../../assets/userIcon.svg';
import signIcon from '../../assets/signIcon.svg';

function ProfileMenu() {
    const [nightMode, setNightMode] = useState(false);

    return (
        <div className="profile-menu">

            <div className="profile-menu-header">
                <img src={pfpGirl} alt="Avatar" className="mobile-avatar" />
                <div>
                    <p className="mobile-username">Marta_st</p>
                    <p className="mobile-email">marta_12334@gmail.com</p>
                </div>
            </div>

            <div className="profile-menu-divider" />

            <div className="profile-menu-body">
                <a href="#" className="profile-menu-item">
                    <img src={userIcon} alt="" className="profile-menu-icon" />
                    My Account
                </a>

                <div className="profile-menu-item">
                    <img src={moonIcon} alt="" className="profile-menu-icon" />
                    Night mode
                    <button
                        className={`profile-toggle${nightMode ? ' profile-toggle--on' : ''}`}
                        onClick={() => setNightMode(!nightMode)}
                        aria-label="Toggle night mode"
                    />
                </div>
            </div>

            <div className="profile-menu-divider" />

            <div className="profile-menu-footer">
                <a href="#" className="profile-menu-item profile-menu-signout">
                    <img src={signIcon} alt="" className="profile-menu-icon" />
                    Sign out
                </a>
            </div>

        </div>
    );
}

export default ProfileMenu;
