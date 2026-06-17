import joinUsStudent from "../assets/joinUsStudent.jpeg"

function StudentCard() {
    return (
        <section className="join-us-card">
            <div className="join-us-content">
                <h1>Register as Student</h1>
                <p>
                    Do consectetur proident proident id eiusmod deserunt consequat
                    pariatur ad ex velit do Lorem reprehenderit.
                </p>

                <button className="btn-primary">Join us</button>
            </div>

            <div className="join-us-image">
                <img src={joinUsStudent} alt="Students" />
            </div>
        </section>
    )
}

export default StudentCard;