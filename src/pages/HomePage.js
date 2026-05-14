import { useNavigate } from "react-router-dom";
import "../styles/Homepage.css";

function HomePage() {

    const navigate = useNavigate();

    const today = new Date().toLocaleDateString();

    return (

        <div className="home-page">

            <div className="home-overlay">

                <div className="home-card">

                    <h1>NATIONAL WATER SERVICE</h1>

                    <p>
                        Vehicle Water Wash & Service
                    </p>

                    <div className="home-info">

                        <div className="info-box">

                            <h3>Date</h3>

                            <p>{today}</p>

                        </div>

                        <div className="info-box">

                            <h3>Location</h3>

                            <p>Rajapalayam</p>

                        </div>

                    </div>

                    <div className="home-buttons">

                        <button
                            onClick={() => navigate("/new-bill")}
                        >
                            Create New Bill
                        </button>

                        <button
                            onClick={() => navigate("/history")}
                        >
                            Bill History
                        </button>

                        <button
                            onClick={() => navigate("/reports")}
                        >
                            Reports
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default HomePage;