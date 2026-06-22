import Box1 from "../components/boxes/Box1";
import Box2 from "../components/boxes/Box2";
import Box3 from "../components/boxes/Box3";

function BlogPage() {
    return (
        <>
            <h1>Blog</h1>
            <div className="boxes">
                <Box1 />
                <Box2 />
                <Box3 />
            </div>
        </>
    )
}

export default BlogPage;