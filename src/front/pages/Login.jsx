import React, { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link, useNavigate } from "react-router-dom";

export const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();
    async function loginRequest(params) {
        const response = await fetch(
            `${store.API_BASE_URL}/api/login`, {
            method: "POST",
            body: JSON.stringify({
                email: email,
                password: password
            }),
            headers: {
                "Content-Type": "application/json"
            }
        }
        );
        const body = await response.json(); 
        if (response.ok) {
            const token = body.token;
            dispatch({
                type: "authenticate",
                payload: token
            });
            setMessage("Login successful! Redirecting...");
            setTimeout(() => navigate("/private"), 1000);
        } else {
            setMessage(body.message || "Invalid email or password");
        }
    }
    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h2 className="mb-4 text-center">Login</h2>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    loginRequest();
                }}
            >
                <div className="mb-3">
                    <label htmlFor="loginEmail" className="form-label">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        id="loginEmail"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <div id="emailHelp" className="form-text">
                        We'll never share your email with anyone else.
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="loginPassword" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="loginPassword"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary">
                        Login
                    </button>
                </div>
            </form>

            {message && (
                <div className="alert alert-info mt-3 text-center">{message}</div>
            )}

            <div className="text-center mt-3">
                <span>Don’t have an account? </span>
                <Link to="/signup">Sign up here</Link>
            </div>
        </div>
    );
};
