import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Login = () => {
    const [idCardNumber, setIdCardNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.post('/login', {
                id_card_number: idCardNumber,
                password: password
            });
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate('/dashboard');
        } catch (err) {
            setError('ID Card Number or Password incorrect');
        }
    };

    return (
        <>
            <nav className="navbar navbar-expand navbar-dark fixed-top bg-primary">
                <div className="container">
                    <a className="navbar-brand" href="/">Installment Cars</a>
                    <ul className="navbar-nav ml-auto">
                        <li className="nav-item">
                            <a className="nav-link" href="/">Login</a>
                        </li>
                    </ul>
                </div>
            </nav>

            <main>
                <header className="jumbotron">
                    <div className="container text-center">
                        <h1 className="display-4 font-weight-bold">Installment Cars</h1>
                    </div>
                </header>

                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-11 col-md-7 col-lg-6">
                            <form className="card card-default shadow-sm" onSubmit={handleLogin}>
                                <div className="card-header bg-white border-bottom">
                                    <h4 className="mb-0 py-1">Login</h4>
                                </div>
                                <div className="card-body py-4">
                                    {error && <div className="alert alert-danger">{error}</div>}
                                    
                                    <div className="form-group row align-items-center">
                                        <label htmlFor="id_card_number" className="col-4 text-right pr-0 font-weight-bold">
                                            ID Card Number
                                        </label>
                                        <div className="col-8">
                                            <input 
                                                type="text" 
                                                id="id_card_number"
                                                name="id_card_number"
                                                className="form-control" 
                                                value={idCardNumber}
                                                onChange={(e) => setIdCardNumber(e.target.value)}
                                                autoComplete="username"
                                                required 
                                            />
                                        </div>
                                    </div>

                                    <div className="form-group row align-items-center">
                                        <label htmlFor="password" className="col-4 text-right pr-0 font-weight-bold">
                                            Password
                                        </label>
                                        <div className="col-8">
                                            <input 
                                                type="password" 
                                                id="password"
                                                name="password"
                                                className="form-control" 
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                autoComplete="current-password"
                                                required 
                                            />
                                        </div>
                                    </div>

                                    <div className="row mt-4">
                                        <div className="col-4"></div>
                                        <div className="col-8">
                                            <button type="submit" className="btn btn-primary px-5 shadow-sm">
                                                Login
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-5 py-4 border-top">
                <div className="container text-center text-muted">
                    Copyright &copy; 2024 - Web Tech ID
                </div>
            </footer>
        </>
    );
};

export default Login;