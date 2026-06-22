import "./JoinUsStudent.css";
import joinUsStudent from "../../assets/joinUsStudent.jpeg"
import { Link } from "react-router-dom";

function StudentCard() {
    return (
        <section className="join-us-card">
            <div className="join-us-content">
                <h1>Register as Student</h1>
                <p>
                    Do consectetur proident proident id eiusmod deserunt consequat
                    pariatur ad ex velit do Lorem reprehenderit.
                </p>

                <Link to="register-student" className="btn-primary">Join us</Link>
            </div>

            <div className="join-us-image">
                <img src={joinUsStudent} alt="Students" />
            </div>
        </section>
    )
}

export default StudentCard;
