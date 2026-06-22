import "./Boxes.css";
import photoBox1 from "../../assets/photoBox1.jpg"

function Box1() {
    return (
        <section href="#" className="box-card" >
            <div className="box-image">
                <img src={photoBox1} alt="People Sitting" />
            </div>
            <div className="box-content">
                <h2 className="box-category">Do consectetur</h2>
                <h1 className="box-title">Aliqua Irure Tempor Lorem Occaecat Volup</h1>
                <div className="box-meta">
                    <span className="box-date">Dec 24, 2022</span>
                    <span className="box-read-time">5 mins read</span>
                </div>
            </div>
        </section>
    )
}

export default Box1;
