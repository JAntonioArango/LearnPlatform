import "./RegistrationTrainerVerification.css";
import { useState } from 'react';
import trainertImage from '../../assets/trainerImage.png';
import downArrowIcon from '../../assets/downArrowIcon.svg';

const RegistrationTrainerVerification = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [specialization, setSpecialization] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Trainer Registration:", { firstName, lastName, specialization });
        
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
                        <input
                            type="text"
                            placeholder="Text..."
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="textbox-verification">
                        <label className="label">Last Name</label>
                        <input
                            type="text"
                            placeholder="Input text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="textbox-verification">
                        <label className="label">Email</label>
                        <input
                            type="email"
                            placeholder="Input text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="dropdown-verification">
                        <label className="label">Specialization</label>
                        <div className="dropdown-button">
                            <select
                                value={specialization}
                                onChange={(e) => setSpecialization(e.target.value)}
                                required
                            >
                                <option value="">Please select</option>
                                <option value="math">Mathematics</option>
                                <option value="science">Science</option>
                                <option value="history">History</option>
                                <option value="arts">Arts</option> 
                            </select>
                            <img src={downArrowIcon} alt="Dropdown Icon" className="dropdown-arrow" />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Submit</button>
                </form>
            </div>
        </div>
    );
}

export default RegistrationTrainerVerification;
