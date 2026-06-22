import "./JoinUsTrainer.css";
import joinUsTrainer from "../../assets/joinUsTrainer.png"
import { Link } from "react-router-dom";

function TrainerCard() {
    return (
        <section className="join-us-card">
            <div className="join-us-content">
                <h1>Register as Trainer</h1>
                <p>
                    Do consectetur proident proident id eiusmod deserunt consequat
                    pariatur ad ex velit do Lorem reprehenderit.
                </p>

                <Link to="register-trainer" className="btn-primary">Join us</Link>
            </div>

            <div className="join-us-image">
                <img src={joinUsTrainer} alt="Trainers" />
            </div>
        </section>
    )
}

export default TrainerCard;
