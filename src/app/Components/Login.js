'use client'
import React, { useEffect, useState } from 'react'
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";

const Login = () => {
    const router = useRouter();
    const { data: session, status } = useSession();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    useEffect(() => {
        if (status === "loading") return;

        if (session) {
            if (session.user.role === "admin") {
                router.push("/admin/dashboard");
            } else {
                router.push("/user/dashboard");
            }
        }
    }, [session, status]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:3001/api/users/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok && result.success) {
            localStorage.setItem("token", result.token);

            if (result.user?.role === "admin") {
                router.push("/admin/dashboard");
            } else {
                router.push("/user/dashboard");
            }
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="col-md-5 col-lg-4">
                <div className="card shadow-lg p-4 rounded">
                    <h3 className="text-center mb-4">Sign in to Blog</h3>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter email"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter password"
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-100 mb-3">
                            Log in
                        </button>

                        <div className="text-center mb-3">
                            <small>
                                Don't have an account?{" "}
                                <span
                                    className="text-primary"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => router.push("/auth/register")}
                                >
                                    Register here
                                </span>
                            </small>
                        </div>

                        <hr />

                        <button
                            type="button"
                            onClick={() => signIn("google")}
                            className="btn btn-outline-danger w-100 mb-2"
                        >
                            Continue with Google
                        </button>

                        <button
                            type="button"
                            onClick={() => signIn("github")}
                            className="btn btn-outline-dark w-100 mb-2"
                        >
                            Continue with GitHub
                        </button>

                        <button
                            type="button"
                            onClick={() => signIn("instagram")}
                            className="btn btn-outline-success w-100"
                        >
                            Continue with Instagram
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
