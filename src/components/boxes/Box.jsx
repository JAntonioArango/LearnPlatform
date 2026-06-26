import "./Boxes.css";

function Box({ image, alt, category, title, date, readTime }) {
  return (
    <section href="#" className="box-card">
      <div className="box-image">
        <img src={image} alt={alt} />
      </div>
      <div className="box-content">
        <h2 className="box-category">{category}</h2>
        <h1 className="box-title">{title}</h1>
        <div className="box-meta">
          <span className="box-date">{date}</span>
          <span className="box-read-time">{readTime}</span>
        </div>
      </div>
    </section>
  );
}

export default Box;
