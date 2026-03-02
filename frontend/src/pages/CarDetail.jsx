import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const InstalmentCarDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState(null);
    const [month, setMonth] = useState("");
    const [notes, setNotes] = useState("");

    useEffect(() => {
        const fetchCar = async () => {
            try {
                const res = await api.get(`/instalment_cars/${id}`);
                setCar(res.data.instalment);
            } catch (err) {
                console.log(err);
            }
        };
        fetchCar();
    }, [id]);

    const handleApply = async () => {
        try {
            await api.post(`/instalment_cars/${id}/apply`, {
                available_month_id: month,
                notes: notes
            });

            alert("Application successful!");
            navigate("/dashboard", { replace: true });
        } catch (err) {
            console.error(err.response?.data);
            alert("Failed to submit: " + (err.response?.data?.message || "Server Error"));
        }
    };

    if (!car) return null;

    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="#">Installment Cars</a>
                </div>
            </nav>

            <main>
                <header className="jumbotron">
                    <div className="container text-center">
                        <div>
                            <h1 className="display-4">{car.car}</h1>
                            <span className="text-muted">
                                Brand : {car.brand}
                            </span>
                        </div>
                    </div>
                </header>

                <div className="container">
                    <div className="row mb-3">
                        <div className="col-md-12">
                            <div className="form-group">
                                <h3>Description</h3>
                                {car.description}
                            </div>
                        </div>

                        <div className="col-md-12">
                            <div className="form-group">
                                <h3>
                                    Price :{" "}
                                    <span className="badge badge-primary">
                                        Rp. {Number(car.price).toLocaleString()}
                                    </span>
                                </h3>
                            </div>
                        </div>
                    </div>

                    <div className="row mb-3">
                        <div className="col-md-12">
                            <div className="form-group">
                                <h3>Select Months</h3>
                                <select
                                    className="form-control"
                                    value={month}
                                    onChange={(e) => setMonth(e.target.value)}
                                >
                                    <option value="">Select Month</option>
                                    {car.available_month?.map((m, index) => (
                                        <option key={index} value={m.month}>
                                            {m.description}
                                        </option>
                                    ))}
                                </select>

                                {month && (
                                    <div className="mt-3 p-3 bg-light border rounded">
                                        <p className="mb-1 text-muted">Estimated Monthly Payment:</p>
                                        <h4 className="text-primary">
                                            Rp. {Math.round(Number(car.price) / Number(month)).toLocaleString()}
                                            <small className="text-muted"> / month</small>
                                        </h4>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-md-12">
                            <div className="form-group">
                                <div className="d-flex align-items-center mb-3">
                                    <label className="mr-3 mb-0">Notes</label>
                                </div>
                                <textarea
                                    className="form-control"
                                    rows="6"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Explain why your installment should be approved"
                                ></textarea>
                            </div>
                        </div>

                        <div className="col-md-12">
                            <div className="form-group">
                                <div className="d-flex align-items-center mb-3">
                                    <button
                                        className="btn btn-primary btn-lg"
                                        onClick={handleApply}
                                    >
                                        Apply
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <footer>
                <div className="container">
                    <div className="text-center py-4 text-muted">
                        Copyright &copy; 2024 - Web Tech ID
                    </div>
                </div>
            </footer>
        </>
    );
};

export default InstalmentCarDetail;