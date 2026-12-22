
import { Link } from 'react-router-dom';

function Navbar() {

    return (
        <nav className="navbar">

            <h2>Women Support Portal</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>

                <Link to="/resources">Resources</Link>

                <Link to="/login">Admin Login</Link>
            </div>

        </nav>
    );
}

export default Navbar;
