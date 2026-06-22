import "./Boxes.css";
import photoBox3 from "../../assets/photoBox3.jpg"

function Box3() {
    return (
        <section href="#" className="box-card" >
            <div className="box-image">
                <img src={photoBox3} alt="People Sitting" />
            </div>
            <div className="box-content">
                <h2 className="box-category">Laboris nulla</h2>
                <h1 className="box-title">Deserunt Cccaecat Qui Amet Tempor Dolore</h1>
                <div className="box-meta">
                    <span className="box-date">Nov 20, 2022</span>
                    <span className="box-read-time">3 mins read</span>
                </div>
            </div>
        </section>
    )
}

export default Box3;
