import React, { useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link, useNavigate } from "react-router-dom";

export const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const { store } = useGlobalReducer();
    const navigate = useNavigate();

    async function signupRequest() {
        try {
            const response = await fetch(`${store.API_BASE_URL}/api/signup`, {
                method: "POST",
                body: JSON.stringify({ email, password }),
                headers: {
                    "Content-Type": "application/json",
                },
            });

            const body = await response.json();

            if (response.ok) {
                setMessage("Signup successful! Redirecting to login...");
                setTimeout(() => navigate("/login"), 2000);
            } else {
                setMessage(body.message || "Signup failed");
            }
        } catch (error) {
            console.error("Signup error:", error);
            setMessage("An error occurred. Please try again later.");
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h2 className="mb-4 text-center">Sign Up</h2>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    signupRequest();
                }}
            >
                <div className="mb-3">
                    <label htmlFor="signupEmail" className="form-label">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        id="signupEmail"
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
                    <label htmlFor="signupPassword" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="signupPassword"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary">
                        Sign Up
                    </button>
                </div>
            </form>

            {message && (
                <div className="alert alert-info mt-3 text-center">{message}</div>
            )}

            <div className="text-center mt-3">
                <span>Already have an account? </span>
                <Link to="/login">Login here</Link>
            </div>
        </div>
    );
};
