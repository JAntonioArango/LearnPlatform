import { useState } from 'react';
import studentImage from '../assets/studentImage.png';

const RegistrationForm = () => {
    const [role, setRole] = useState("student");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [dob, setDob] = useState("");
    const [address, setAddress] = useState("");
    const [specialization, setSpecialization] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (role === "student") {
            console.log("Student Registration:", { firstName, lastName, dob, address });
        } else {
            console.log("Trainer Registration:", { firstName, lastName, specialization });
        }
    };

    return (
        <div className="container d-flex justify-content-center text-start align-items-center vh-100">
            <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "500px" }}>

                <div className="registration-image-side">
                    <img
                    src={studentImage}
                    alt="Student"
                    className="img-fluid"
                    />
                </div>

                <h3 className="card-title text-start mb-4">Registration</h3>

                <form onSubmit={handleSubmit}>

                    {/* Role Selection */}
                    <div className="mb-3">
                        <label className="form-label">Register as </label>
                        <select 
                        className="form-select" 
                        value={role} 
                        onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="trainer">Trainer</option>
                        </select>
                    </div>

                    {/* Common Fields */}
                    <div className="mb-3">
                        <label className="form-label">First Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Last Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            required
                        />
                    </div>

                    {/* Student Specific Fields */}
                    {role === "student" && (
                        <>
                            <div className="mb-3">
                                <label className="form-label">
                                    Date of Birth{" "}
                                    <span className="text-muted small">(Optional)</span>    
                                    </label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={dob}
                                    onChange={(e) => setDob(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Address{" "} 
                                    <span className="text-muted small">(Optional)</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                    />
                            </div>
                        </>
                    )}

                    {/* Trainer Specific Fields */}
                    {role === "trainer" && (
                        <div className="mb-3">
                            <label className="form-label">Specialization</label>
                            <select
                                className="form-select"
                                value={specialization}
                                onChange={(e) => setSpecialization(e.target.value)}
                                required
                            >
                                <option value="">Select Specialization</option>
                                <option value="math">Mathematics</option>
                                <option value="science">Science</option>
                                <option value="history">History</option>
                                <option value="arts">Arts</option> 
                            </select>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary w-100">
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}

export default RegistrationForm;
