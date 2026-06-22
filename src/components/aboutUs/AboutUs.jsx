import "./AboutUs.css";
import aboutUsImage from "../../assets/aboutUsImage.png";

function AboutUs() {
    return (
        <>
            <h1>About Us</h1>
            <p className="home-text">
                Welcome to the 'About Us' section of Learn Platform, where we aim to provide you with a deeper understanding of our philosophy, values, and mission. Established in 2023, Learn Platform was born out of a passion for learning and a belief in the power of knowledge to transform lives. 
            </p>
            <img src={aboutUsImage} alt="Home Image" className="home-image" />
        </>
    )
}

export default AboutUs;
