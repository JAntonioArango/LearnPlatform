import joinUsTrainer from "../assets/joinUsTrainer.png"

function TrainerCard() {
    return (
        <section className="join-us-card">
            <div className="join-us-content">
                <h1>Register as Trainer</h1>
                <p>
                    Do consectetur proident proident id eiusmod deserunt consequat
                    pariatur ad ex velit do Lorem reprehenderit.
                </p>

                <button className="btn-primary">Join us</button>
            </div>

            <div className="join-us-image">
                <img src={joinUsTrainer} alt="Trainers" />
            </div>
        </section>
    )
}

export default TrainerCard;