

import { Link } from "react-router-dom";

function Found404() {
    return (
        <>
            <h1>404 Not Found</h1>
            <Link to="/" className="btn btn-warning">
                Link to Home
            </Link>
        </>
    );
}

export default Found404;//export this function to use it in another component