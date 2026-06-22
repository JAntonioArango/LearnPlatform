import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div>
            <h2>404 - Page Not Found</h2>
            <p>The page you're looking for doens't exist.</p>
            <Link to="/">Go back home</Link>
        </div>
    )
}

export default NotFoundPage;