import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const InstalmentCars = () => {
    const [cars, setCars] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const res = await api.get("/instalment_cars");
                setCars(res.data.cars || []);
            } catch (err) {
                console.log("Error fetching data:", err);
            }
        };

        fetchCars();
    }, []);

    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="/dashboard">Installment Cars</a>
                </div>
            </nav>

            <main>
                <header className="jumbotron">
                    <div className="container">
                        <h1 className="display-4">Cars</h1>
                    </div>
                </header>

                <div className="container mb-5">
                    <div className="section-header mb-4">
                        <h4 className="section-title text-muted font-weight-normal">
                            List of Cars
                        </h4>
                    </div>

                    <div className="section-body">
                        {cars?.map((car) => (
                            <article className="spot" key={car.id}>
                                <div className="row">
                                    <div className="col-5">
                                        <h5 className="text-primary">{car.car}</h5>
                                        <span className="text-muted">
                                            {car.description}
                                        </span>
                                    </div>
                                    <div className="col-4">
                                        <h5>Available Month</h5>
                                        <span className="text-muted">
                                            {car.available_month
                                                ?.map((m) => `${m.month} Months`) 
                                                .join(", ")}
                                        </span>
                                    </div>
                                    <div className="col-3">
                                        <button
                                            className="btn btn-danger btn-lg btn-block"
                                            onClick={() => navigate(`/cars/${car.id}`)}
                                        >
                                            Detail
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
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

export default InstalmentCars;