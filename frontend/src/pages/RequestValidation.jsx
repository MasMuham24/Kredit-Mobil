import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function RequestValidation() {
    const navigate = useNavigate();

    const [isWorking, setIsWorking] = useState("yes");
    const [job, setJob] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [income, setIncome] = useState("");
    const [reason, setReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await api.post("/validation", {
                job: isWorking === "yes" ? job : null,
                job_description: isWorking === "yes" ? jobDescription : null,
                income: isWorking === "yes" ? income : 0,
                reason_accepted: reason
            });

            navigate("/dashboard", { replace: true });
        } catch (err) {
            console.log(err.response);
            setError("Failed to send validation request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="#">
                        Installment Cars
                    </a>
                </div>
            </nav>

            <main>
                {/* ===== HEADER ===== */}
                <header className="jumbotron">
                    <div className="container">
                        <h1 className="display-4">
                            Request Data Validation
                        </h1>
                    </div>
                </header>

                <div className="container">
                    <form onSubmit={handleSubmit}>
                        <div className="row mb-4">

                            {/* ===== LEFT SIDE ===== */}
                            <div className="col-md-6">
                                <div className="form-group">

                                    <div className="d-flex align-items-center mb-3">
                                        <label className="mr-3 mb-0">
                                            Are you working?
                                        </label>
                                        <select
                                            className="form-control-sm"
                                            value={isWorking}
                                            onChange={(e) =>
                                                setIsWorking(e.target.value)
                                            }
                                        >
                                            <option value="yes">
                                                Yes, I have
                                            </option>
                                            <option value="no">
                                                No
                                            </option>
                                        </select>
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Your Job"
                                        className="form-control mt-2 mb-2"
                                        value={job}
                                        onChange={(e) =>
                                            setJob(e.target.value)
                                        }
                                        disabled={isWorking === "no"}
                                    />

                                    <textarea
                                        className="form-control"
                                        rows="5"
                                        placeholder="describe what you do in your job"
                                        value={jobDescription}
                                        onChange={(e) =>
                                            setJobDescription(e.target.value)
                                        }
                                        disabled={isWorking === "no"}
                                    />

                                    <input
                                        type="number"
                                        placeholder="Income (Rp)"
                                        className="form-control mt-2"
                                        value={income}
                                        onChange={(e) =>
                                            setIncome(e.target.value)
                                        }
                                        disabled={isWorking === "no"}
                                    />
                                </div>
                            </div>

                            {/* ===== RIGHT SIDE ===== */}
                            <div className="col-md-12">
                                <div className="form-group">
                                    <div className="d-flex align-items-center mb-3">
                                        <label className="mr-3 mb-0">
                                            Reason Accepted
                                        </label>
                                    </div>

                                    <textarea
                                        className="form-control"
                                        rows="6"
                                        placeholder="Explain why you should be accepted"
                                        value={reason}
                                        onChange={(e) =>
                                            setReason(e.target.value)
                                        }
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading ? "Sending..." : "Send Request"}
                        </button>
                    </form>
                </div>
            </main>

            {/* ===== FOOTER ===== */}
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