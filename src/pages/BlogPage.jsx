import Box from "../components/boxes/Box";
import photoBox1 from "../assets/photoBox1.jpg";
import photoBox2 from "../assets/photoBox2.png";
import photoBox3 from "../assets/photoBox3.jpg";

function BlogPage() {
  return (
    <>
      <h1>Blog</h1>
      <div className="boxes">
        <Box
          image={photoBox1}
          alt="People Sitting"
          category="Do consectetur"
          title="Aliqua Irure Tempor Lorem Occaecat Volup"
          date="Dec 24, 2022"
          readTime="5 mins read"
        />
        <Box
          image={photoBox2}
          alt="People Sitting"
          category="Consequat labore"
          title="Commodo Deserunt Ipsum Occaecat Qui"
          date="Dec 12, 2022"
          readTime="10 mins read"
        />
        <Box
          image={photoBox3}
          alt="People Sitting"
          category="Laboris nulla"
          title="Deserunt Cccaecat Qui Amet Tempor Dolore"
          date="Nov 20, 2022"
          readTime="3 mins read"
        />
      </div>
    </>
  );
}

export default BlogPage;
