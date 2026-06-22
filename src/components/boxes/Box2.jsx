import "./Boxes.css";
import photoBox2 from "../../assets/photoBox2.png"

function Box2() {
    return (
        <section href="#" className="box-card" >
            <div className="box-image">
                <img src={photoBox2} alt="People Sitting" />
            </div>
            <div className="box-content">
                <h2 className="box-category">Consequat labore</h2>
                <h1 className="box-title">Commodo Deserunt Ipsum Occaecat Qui</h1>
                <div className="box-meta">
                    <span className="box-date">Dec 12, 2022</span>
                    <span className="box-read-time">10 mins read</span>
                </div>
            </div>
        </section>
    )
}

export default Box2;
