// File: src/pages/NewBill.js

import { useState } from "react";
import axios from "axios";
import "../styles/NewBill.css";
import ReceiptModal from "../components/ReceiptModal";

function NewBill() {

    const [createdBill, setCreatedBill] = useState(null);

    const [form, setForm] = useState({
        customerName: "",
        phone: "",
        vehicleNumber: "",
        vehicleType: ""
    });

    const [selected, setSelected] = useState([]);
    const [loading, setLoading] = useState(false);

    const vehicleData = {

        "XL Super": {
            services: [
                { id: 1, name: "Water Service", price: 100 }
            ]
        },

        "Splendor": {
            services: [
                { id: 1, name: "Water Service", price: 100 }
            ]
        },

        "Pulsar": {
            services: [
                { id: 1, name: "Water Service", price: 100 }
            ]
        },

        "FZ": {
            services: [
                { id: 1, name: "Water Service", price: 100 }
            ]
        },

        "Bullet": {
            services: [
                { id: 1, name: "Water Service", price: 150 }
            ]
        },

        "Auto": {
            services: [
                { id: 1, name: "Water Service", price: 400 }
            ]
        },

        "Indica": {
            services: [
                { id: 3, name: "Full Service", price: 450 },
                { id: 4, name: "Body Wash", price: 350 }
            ]
        },

        "Santro": {
            services: [
                { id: 3, name: "Full Service", price: 450 },
                { id: 4, name: "Body Wash", price: 350 }
            ]
        },

        "Etios": {
            services: [
                { id: 3, name: "Full Service", price: 500 },
                { id: 4, name: "Body Wash", price: 400 }
            ]
        },

        "Honda City": {
            services: [
                { id: 3, name: "Full Service", price: 500 },
                { id: 4, name: "Body Wash", price: 400 }
            ]
        },

        "Dzire": {
            services: [
                { id: 3, name: "Full Service", price: 500 },
                { id: 4, name: "Body Wash", price: 400 }
            ]
        },

        "i20": {
            services: [
                { id: 3, name: "Full Service", price: 500 },
                { id: 4, name: "Body Wash", price: 400 }
            ]
        },

        "Kia": {
            services: [
                { id: 3, name: "Full Service", price: 550 },
                { id: 4, name: "Body Wash", price: 450 }
            ]
        },

        "Creta": {
            services: [
                { id: 3, name: "Full Service", price: 550 },
                { id: 4, name: "Body Wash", price: 450 }
            ]
        },

        "XUV": {
            services: [
                { id: 3, name: "Full Service", price: 550 },
                { id: 4, name: "Body Wash", price: 450 }
            ]
        },

        "Tata Ace": {
            services: [
                { id: 1, name: "Water Service", price: 450 },
                { id: 2, name: "Grease", price: 400 },
                { id: 3, name: "Full Service", price: 500 }
            ]
        },

        "Dost": {
            services: [
                { id: 1, name: "Water Service", price: 550 },
                { id: 2, name: "Grease", price: 450 },
                { id: 3, name: "Full Service", price: 600 }
            ]
        }

    };

    const services =
        vehicleData[form.vehicleType]?.services || [];

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        if (name === "vehicleType") {
            setSelected([]);
        }
    };

    const toggleService = (service) => {

        if (selected.find(item => item.id === service.id)) {

            setSelected(
                selected.filter(item => item.id !== service.id)
            );

        } else {

            setSelected([...selected, service]);

        }
    };

    const total = selected.reduce(
        (sum, item) => sum + item.price,
        0
    );

    const createBill = async () => {

        if (
            !form.customerName ||
            !form.phone ||
            !form.vehicleNumber ||
            !form.vehicleType ||
            selected.length === 0
        ) {
            alert("Fill all fields");
            return;
        }

        try {

            setLoading(true);

            const payload = {
                customerName: form.customerName,
                phone: form.phone,
                vehicleNumber: form.vehicleNumber,
                vehicleType: form.vehicleType,
                serviceIds: selected.map(item => item.id),
                totalAmount: total
            };

            const res = await axios.post(
                "https://nws-backend-rwjw.onrender.com/api/bills",
                payload
            );

            setCreatedBill({
                ...res.data,

                customerName: form.customerName,
                vehicleType: form.vehicleType,
                vehicleNumber: form.vehicleNumber,

                selectedServices: selected,

                totalAmount: total
            });

            setForm({
                customerName: "",
                phone: "",
                vehicleNumber: "",
                vehicleType: ""
            });

            setSelected([]);

        } catch (error) {

            console.log(error);
            alert("Failed to create bill");

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="bill-page">

            <div className="bill-card">

                <h2>Create New Bill</h2>

                <div className="form-grid">

                    <input
                        type="text"
                        name="customerName"
                        placeholder="Customer Name"
                        value={form.customerName}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        name="vehicleNumber"
                        placeholder="Vehicle Number"
                        value={form.vehicleNumber}
                        onChange={handleChange}
                    />

                    <select
                        name="vehicleType"
                        value={form.vehicleType}
                        onChange={handleChange}
                    >

                        <option value="">Select Vehicle</option>

                        <option value="XL Super">XL Super</option>
                        <option value="Splendor">Splendor</option>
                        <option value="Pulsar">Pulsar</option>
                        <option value="FZ">FZ</option>
                        <option value="Bullet">Bullet</option>

                        <option value="Auto">Auto</option>

                        <option value="Indica">Indica</option>
                        <option value="Santro">Santro</option>

                        <option value="Etios">Etios</option>
                        <option value="Honda City">Honda City</option>
                        <option value="Dzire">Dzire</option>
                        <option value="i20">i20</option>

                        <option value="Kia">Kia</option>
                        <option value="Creta">Creta</option>
                        <option value="XUV">XUV</option>

                        <option value="Tata Ace">Tata Ace</option>

                        <option value="Dost">Dost</option>

                    </select>

                </div>

                <h3>Select Services</h3>

                {form.vehicleType === "" ? (

                    <p className="choose-text">
                        Please choose vehicle first
                    </p>

                ) : (

                    <div className="services-list">

                        {services.map(service => (

                            <div
                                key={service.id}
                                className={
                                    selected.find(item => item.id === service.id)
                                        ? "service-row active"
                                        : "service-row"
                                }
                                onClick={() => toggleService(service)}
                            >

                                <div className="left-service">

                                    <input
                                        type="checkbox"
                                        checked={
                                            !!selected.find(
                                                item => item.id === service.id
                                            )
                                        }
                                        readOnly
                                    />

                                    <span>{service.name}</span>

                                </div>

                                <strong>₹{service.price}</strong>

                            </div>

                        ))}

                    </div>

                )}

                <div className="bottom-row">

                    <div>
                        <p>Total Amount</p>
                        <h1>₹{total}</h1>
                    </div>

                    <button
                        onClick={createBill}
                        disabled={loading}
                    >
                        {loading ? "Creating..." : "Create Bill"}
                    </button>

                </div>

            </div>

            {createdBill && (
                <ReceiptModal
                    bill={createdBill}
                    onClose={() => setCreatedBill(null)}
                />
            )}

        </div>
    );
}

export default NewBill;