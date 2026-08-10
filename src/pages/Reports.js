import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Reports.css";

function ReportsPage() {

    const [bills, setBills] = useState([]);

    useEffect(() => {
        fetchBills();
    }, []);

    const fetchBills = async () => {

        try {

            const response = await axios.get(
                "https://nws-backend-rwjw.onrender.com/api/bills"
            );

            setBills(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    const totalBills = bills.length;

    const totalIncome = bills.reduce(
        (sum, bill) => sum + bill.totalAmount,
        0
    );

    const highestBill = bills.length > 0
        ? Math.max(...bills.map(bill => bill.totalAmount))
        : 0;

    const averageBill = bills.length > 0
        ? (totalIncome / totalBills).toFixed(2)
        : 0;

    const today = new Date().toLocaleDateString();

    const todayBills = bills.filter(bill => {

        const billDate =
            new Date(bill.createdAt).toLocaleDateString();

        return billDate === today;

    });

    const todayIncome = todayBills.reduce(
        (sum, bill) => sum + bill.totalAmount,
        0
    );

    return (

        <div className="reports-page">

            <h1>Reports Dashboard</h1>

            <div className="reports-grid">

                <div className="report-card">
                    <h2>Total Bills</h2>
                    <p>{totalBills}</p>
                </div>

                <div className="report-card">
                    <h2>Total Income</h2>
                    <p>₹{totalIncome}</p>
                </div>

                <div className="report-card">
                    <h2>Today's Bills</h2>
                    <p>{todayBills.length}</p>
                </div>

                <div className="report-card">
                    <h2>Today's Income</h2>
                    <p>₹{todayIncome}</p>
                </div>

                <div className="report-card">
                    <h2>Highest Bill</h2>
                    <p>₹{highestBill}</p>
                </div>

                <div className="report-card">
                    <h2>Average Bill</h2>
                    <p>₹{averageBill}</p>
                </div>

            </div>

        </div>
    );
}

export default ReportsPage;