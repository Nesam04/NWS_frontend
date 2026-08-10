import { useEffect, useState } from "react";
import axios from "axios";
import"../styles/History.css";
function HistoryPage() {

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

    return (

        <div className="history-page">

            <h1>Bill History</h1>

            <table>

                <thead>

                <tr>
                    <th>Bill No</th>
                    <th>Customer</th>
                    <th>Vehicle</th>
                    <th>Amount</th>
                </tr>

                </thead>

                <tbody>

                {bills.map((bill) => (

                    <tr key={bill.id}>

                        <td>{bill.id}</td>

                        <td>{bill.customerName}</td>

                        <td>
                            {bill.vehicle?.vehicleNumber}
                        </td>

                        <td>
                            ₹{bill.totalAmount}
                        </td>

                    </tr>

                ))}

                </tbody>

            </table>

        </div>
    );
}

export default HistoryPage;