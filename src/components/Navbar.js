import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    return (

        <nav className="navbar">

            <h1>NATIONAL WATER SERVICE</h1>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                <Link to="/new-bill">
                    New Bill
                </Link>

                <Link to="/history">
                    History
                </Link>

                <Link to="/reports">
                    Reports
                </Link>

            </div>

        </nav>

    );
}

export default Navbar;