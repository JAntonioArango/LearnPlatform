import "./RegistrationStudentVerification.css";
import { useState } from 'react';
import studentImage from '../../assets/studentImage.png';
import MyDatePicker from '../datePicker/DatePicker';

const RegistrationStudentVerification = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState(null);
    const [address, setAddress] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Student Registration:", { firstName, lastName, dateOfBirth, address });
        
    };

    return (
        <div className="registration-container">
            <h1 className="registration-title">Registration</h1>
            <p className="registration-subtitle">Student</p>

            <div className="registration-body">

                <div className="registration-image">
                    <img src={studentImage} alt="Student" />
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

                    <div className="textbox-verification">
                        <label className="label">Date of Birth (optional)</label>
                        <MyDatePicker
                            label="Select Date"
                            value={dateOfBirth}
                            onChange={(date) => setDateOfBirth(date)}
                        />
                    </div>

                    <div className="textbox-verification">
                        <label className="label">Address (optional)</label>
                        <input
                            type="text"
                            placeholder="Input text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: '100%' }}>Submit</button>
                </form>
            </div>
        </div>
    );
}

export default RegistrationStudentVerification;
