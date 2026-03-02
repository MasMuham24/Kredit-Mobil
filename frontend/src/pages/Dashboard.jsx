import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import React from "react";
import api from "../api/axios";

export default function Dashboard() {
    const [validation, setValidation] = useState(null);
    const [instalments, setInstalments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/", { replace: true });
            return;
        }

        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const validationRes = await api.get("/validations");
            const applicationsRes = await api.get("/applications");
            setValidation(validationRes.data.validation || null);

            setInstalments(applicationsRes.data.instalments || []);
        } catch (err) {
            console.log("Dashboard error:", err.response);
        }
    };

    const renderBadge = (status) => {
        if (!status) return null;

        const s = status.toLowerCase();

        if (s === "accepted") {
            return <span className="badge badge-success">Accepted</span>;
        }

        if (s === "declind" || s === "declined" || s === "rejected") {
            return <span className="badge badge-danger">Declined</span>;
        }

        return <span className="badge badge-info">Pending</span>;
    };

    const formatRupiah = (number) => {
        if (!number) return "-";
        return new Intl.NumberFormat("id-ID").format(number);
    };

    const handleLogout = async () => {
        try {
            await api.post("/logout");
        } catch (err) {
            console.log(err);
        }

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/", { replace: true });
    };

    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="#">
                        Installment Cars
                    </a>

                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav ml-auto">
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Society
                                </a>
                            </li>
                            <li className="nav-item">
                                <button
                                    onClick={handleLogout}
                                    className="nav-link btn btn-link text-white"
                                    style={{ textDecoration: "none" }}
                                >
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <main>
                <header className="jumbotron">
                    <div className="container">
                        <h1 className="display-4">Dashboard</h1>
                    </div>
                </header>

                <div className="container">
                    <section className="validation-section mb-5">
                        <div className="section-header mb-3">
                            <h4 className="section-title text-muted">
                                My Data Validation
                            </h4>
                        </div>

                        <div className="row">

                            {!validation && (
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header">
                                            <h5 className="mb-0">Data Validation</h5>
                                        </div>
                                        <div className="card-body">
                                            <Link
                                                to="/request-validation"
                                                className="btn btn-primary btn-block"
                                            >
                                                + Request validation
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {validation && (
                                <div className="col-md-4">
                                    <div className="card card-default">
                                        <div className="card-header border-0">
                                            <h5 className="mb-0">Data Validation</h5>
                                        </div>
                                        <div className="card-body p-0">
                                            <table className="table table-striped mb-0">
                                                <tbody>
                                                    <tr>
                                                        <th>Status</th>
                                                        <td>
                                                            {renderBadge(validation.status)}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Job</th>
                                                        <td className="text-muted">
                                                            {validation.job || "-"}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Income/Month</th>
                                                        <td className="text-muted">
                                                            Rp. {formatRupiah(validation.income)}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Validator</th>
                                                        <td className="text-muted">
                                                            {validation.validator || "-"}
                                                        </td>
                                                    </tr>
                                                    <tr>
                                                        <th>Validator Notes</th>
                                                        <td className="text-muted">
                                                            {validation.validator_notes || "-"}
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </section>
                    
                    <section className="validation-section mb-5">
                        <div className="section-header mb-3">
                            <div className="row">
                                <div className="col-md-8">
                                    <h4 className="section-title text-muted">
                                        My Installment Cars
                                    </h4>
                                </div>
                                <div className="col-md-4">
                                    {validation?.status === "accepted" && (
                                        <Link
                                            to="/cars"
                                            className="btn btn-primary btn-lg btn-block"
                                        >
                                            + Add Installment Cars
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="section-body">
                            <div className="row mb-4">

                                {validation?.status !== "accepted" && (
                                    <div className="col-md-12">
                                        <div className="alert alert-warning">
                                            Your validation must be approved by validator to Installment Cars.
                                        </div>
                                    </div>
                                )}

                                {instalments.map((item) => (
                                    <div className="col-md-6" key={item.id}>
                                        <div className="card card-default">
                                            <div className="card-header border-0">
                                                <h5 className="mb-0">
                                                    {item.car}
                                                </h5>
                                            </div>
                                            <div className="card-body p-0">
                                                <table className="table table-striped mb-0">
                                                    <tbody>
                                                        <tr>
                                                            <th>Description</th>
                                                            <td className="text-muted">
                                                                {item.description}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <th>Price</th>
                                                            <td className="text-muted">
                                                                Rp. {formatRupiah(item.price)}
                                                            </td>
                                                        </tr>

                                                        {item.applications?.map((app, index) => (
                                                            <React.Fragment key={index}>
                                                                <tr>
                                                                    <th>Installment</th>
                                                                    <td className="text-muted">
                                                                        {app.month} Months{" "}
                                                                        {renderBadge(app.apply_status)}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <th>Notes</th>
                                                                    <td className="text-muted">
                                                                        {app.notes}
                                                                    </td>
                                                                </tr>
                                                            </React.Fragment>
                                                        ))}

                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </section>

                </div>
            </main>

            {/* ================= FOOTER ================= */}
            <footer>
                <div className="container">
                    <div className="text-center py-4 text-muted">
                        Copyright &copy; 2024 - Web Tech ID
                    </div>
                </div>
            </footer>
        </>
    );
}