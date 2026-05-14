// File: src/components/ReceiptModal.js

import "../styles/ReceiptModal.css";

function ReceiptModal({ bill, onClose }) {

    if (!bill) return null;

    const date = new Date(bill.createdAt).toLocaleDateString();

    const printBill = () => {
        window.print();
    };

    const hasService = (serviceName) => {
        return bill.selectedServices?.some(
            service => service.name === serviceName
        );
    };

    return (

        <div className="receipt-overlay">

            <div className="receipt-card">

                <div className="receipt-header">

                    <h1>NATIONAL</h1>

                    <h2>WATER SERVICE</h2>

                    <p>
                        Opp. Padmavathi Petrol Bunk,<br />
                        Near Sri Balaji Steels Madurai Road,<br />
                        Rajapalayam - 626117
                    </p>

                    <div className="phone-row">
                        <span>99427 79989</span>
                        <span>98428 24088</span>
                    </div>

                </div>

                <div className="bill-top">

                    <p>
                        <strong>No:</strong> {bill.id}
                    </p>

                    <p>
                        <strong>Date:</strong> {date}
                    </p>

                </div>

                <div className="receipt-body">

                    <div className="receipt-row">
                        <span>M/s</span>
                        <p>{bill.customerName}</p>
                    </div>

                    <div className="receipt-row">
                        <span>Type</span>
                        <p>{bill.vehicle?.vehicleType}</p>
                    </div>

                    <div className="receipt-row">
                        <span>Vechicle.No</span>
                        <p>{bill.vehicle?.vehicleNumber}</p>
                    </div>

                    <div className="receipt-row">
                        <span>Water Service</span>
                        <p>
                            {
                                hasService("Water Service")
                                    ? "✓"
                                    : "-"
                            }
                        </p>
                    </div>

                    <div className="receipt-row">
                        <span>Grease</span>
                        <p>
                            {
                                hasService("Grease")
                                    ? "✓"
                                    : "-"
                            }
                        </p>
                    </div>

                    <div className="receipt-row">
                        <span>Full Service</span>
                        <p>
                            {
                                hasService("Full Service")
                                    ? "✓"
                                    : "-"
                            }
                        </p>
                    </div>

                    <div className="receipt-row">
                        <span>Body Wash</span>
                        <p>
                            {
                                hasService("Body Wash")
                                    ? "✓"
                                    : "-"
                            }
                        </p>
                    </div>

                    <div className="receipt-row total-row">
                        <span>Total</span>
                        <p>₹{bill.totalAmount}</p>
                    </div>

                </div>

                <div className="receipt-buttons no-print">

                    <button onClick={printBill}>
                        Print
                    </button>

                    <button onClick={onClose}>
                        Close
                    </button>

                </div>

            </div>

        </div>

    );
}

export default ReceiptModal;