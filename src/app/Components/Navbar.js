'use client'

import { useRouter } from "next/navigation";

import { useEffect, useState } from "react";
import jwt from "./jwt.js";


import {  signOut, useSession } from "next-auth/react";

const Navbar = () => {
    const [user, setUser] = useState(null);
      const { data: session, status } = useSession();
    const router = useRouter();

    const  handlelogout = async(e) => {
        localStorage.removeItem("token")
        await signOut({ redirect: false });
        router.push("/auth/login")
    };

   useEffect(() => {
    if (session?.user) {
      setUser({
        firstname: session.user.firstname || session.user.name?.split(" ")[0],
        lastname: session.user.lastname || session.user.name?.split(" ")[1],
        email: session.user.email,
        role: session.user.role || "user",
        image: session.user.image,
        source: "google",
      });
    }
    else {
      const tokenUser = jwt();
      if (tokenUser) {
        setUser({
          firstname: tokenUser.firstname,
          lastname: tokenUser.lastname,
          email: tokenUser.email,
          role: tokenUser.role,
          source: "manual",
        });
      }
    }
  }, [session]);

    const handleProfile = (e) => {
        if (user?.role === "admin") {

            router.push("/auth/profile")
        } else {
            router.push("/auth/profile")
        }
    }



    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    {user?.role === "admin" ? (
                        <a className="navbar-brand" href="/admin/dashboard">My-Blog App</a>
                    ) : <a className="navbar-brand" href="/user/dashboard">My-Blog App</a>}

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent " style={{ justifyContent: "end" }}>

                        {user?.role === "admin" ? (
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a className="nav-link" href="/admin/Blogs">Blogs</a>
                                </li>
                            </ul>
                        ) : <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link" href="/user/Blogs">Blogs</a>
                            </li>
                        </ul>}


                        <ul className="navbar-nav  mb-2 mb-lg-0">
                            <li className="nav-item">
                                <span className="fw-bold fs-5 me-5">Welcome {`${user?.firstname} ${user?.lastname} `}</span>
                            </li>
                            

                            <div className="dropdown me-5">
                                <img className=" dropdown-toggle" src="/default.jpg" alt="default-profile" role="button" id="dropdownMenuLink" style={{ width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer" }} data-bs-toggle="dropdown" aria-expanded="false" />

                                <ul className="dropdown-menu " style={{ fontSize: "20px !important ; position: absolute !important; left: -69px !important;  margin-top:10px !important" }} aria-labelledby="dropdownMenuLink">
                                    <li><a className="dropdown-item" href="#">Setting</a></li>
                                    <li><a className="dropdown-item" onClick={handleProfile}>Profile</a></li>
                                    <li><a className="dropdown-item" onClick={handlelogout}>Log Out</a></li>
                                </ul>
                            </div>
                        </ul>

                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar
