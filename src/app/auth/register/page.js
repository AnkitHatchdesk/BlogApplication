'use client'
import React, { useState } from 'react'
import { useRouter } from "next/navigation";

const Register = () => {
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        firstname: '',
        lastname: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:3001/api/users/SignUp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const result = await response.json();

        if (response.ok && result.success) {
            router.push("/login");
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="container vh-100 d-flex justify-content-center align-items-center">
            <div className="col-md-6 col-lg-5">
                <div className="card shadow-lg p-4 rounded">
                    <h3 className="text-center mb-4">Registration Form</h3>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">First Name</label>
                            <input
                                type="text"
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter first name"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                                type="text"
                                name="lastname"
                                value={formData.lastname}
                                onChange={handleChange}
                                className="form-control"
                                placeholder="Enter last name"
                                required
                            />
                        </div>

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

                        <button type="submit" className="btn btn-primary w-100">
                            Sign Up
                        </button>

                        <div className="text-center mt-3">
                            <small>
                                Already have an account?{" "}
                                <span
                                    className="text-primary"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => router.push("/auth/login")}
                                >
                                    Login here
                                </span>
                            </small>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
