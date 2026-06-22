import "./Security.css";
import "../button/Button.css";
import { useState } from 'react';
import eyeSlash from '../../assets/eyeSlash.svg';
import lock from '../../assets/lock.svg';

function Security() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Change password:', { currentPassword, newPassword, confirmPassword });
    };

    const handleCancel = () => {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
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
                                <img src={eyeSlash} alt="Toggle visibility" className="security-eye-icon" />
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
                                <img src={eyeSlash} alt="Toggle visibility" className="security-eye-icon" />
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
                                <img src={eyeSlash} alt="Toggle visibility" className="security-eye-icon" />
                            </div>
                        </div>

                        <div className="security-actions">
                            <button type="button" className="security-cancel-btn" onClick={handleCancel}>
                                Cancel
                            </button>
                            <button type="submit" className="btn-primary change-password-button">
                                Change password
                            </button>
                        </div>

                    </form>
                </div>

            </div>
        </div>
    );
}

export default Security;
