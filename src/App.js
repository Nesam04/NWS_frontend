import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import NewBill from "./pages/NewBill";
import HistoryPage from "./pages/History";
import ReportsPage from "./pages/Reports";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/new-bill"
                    element={<NewBill />}
                />

                <Route
                    path="/history"
                    element={<HistoryPage />}
                />

                <Route
                    path="/reports"
                    element={<ReportsPage />}
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;