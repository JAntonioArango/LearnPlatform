import "./Home.css";
import homeImage from "../../assets/homeImage.png";
import homeBakground from "../../assets/homeBackground.png"
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <h1>Let's start learning</h1>
            <p className="home-text">
                Welcome to Learn Platform - where every day is a day to learn. Dive into the vast ocean of knowledge and empower yourself with the tools for a successful tomorrow. Happy learning!
            </p>
            <img src={homeImage} alt="Home Image" className="home-image" />

            <section
                className="home-join-section"
                style={{ backgroundImage: `url(${homeBakground})` }}
            >
                <div className="home-join-content">
                    <h2 className="home-join-title">Join us</h2>
                    <p>
                        Qui ut exercitation officia proident enim non tempor tempor ipsum ex nulla ea adipisicing sit consequat enim elit cupidatat o
                    </p>
                    <Link to="/join-us" className="btn-primary join-us-button">Join us</Link>
                </div>
            </section>

        </>
    )
}

export default Home;
