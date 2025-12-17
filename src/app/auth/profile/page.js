
'use client'

import jwt from "@/app/Components/jwt";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";


export default function userprofile() {
    const router = useRouter();
  
    const [user, setUser] = useState({
  firstname: "",
  lastname: "",
  email: "",
  role: ""
});

    console.log("user profile", user)


    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });
    };

    useEffect(() => {
        fetchProfile();
    }, []);


    const fetchProfile = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3001/api/users/profile", {
         method: "GET",
        headers: {
             "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await res.json();

    if (data.success) {
        setUser({
            firstname: data.data.firstname || "",
            lastname: data.data.lastname || "",
            email: data.data.email || "",
            role: data.data.role
        });
    }
};


 const handleProfile = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:3001/api/users/updateprofile", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            firstname: user.firstname,
            lastname: user.lastname,
            email: user.email
        }),
    });

    const data = await res.json();

    if (data.success) {
        setUser(data.data); // UI update

        if (data.data.role === "admin") {
            router.push("/admin/dashboard");
        } else {
            router.push("/user/dashboard");
        }
    }
};




    return (
        <div className='w-50 m-auto'>
            <div >
                <h1>Edit Profile</h1>
            </div>

            <form onSubmit={handleProfile}>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        name="email"
                        className="form-control"
                        value={user?.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">First Name</label>
                    <input
                        name="firstname"
                        className="form-control"
                        value={user?.firstname}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Last Name</label>
                    <textarea
                        name="lastname"
                        className="form-control"
                        value={user?.lastname}
                        onChange={handleChange}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Image</label>
                    <input
                        name="imageUrL"
                        type="file"
                        className="form-control"
                       
                        onChange={handleChange}
                    />
                </div>

                <button className="btn btn-primary" type="submit">
                    Update profile
                </button>
            </form>
        </div>
    );
}
