'use client'


import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { MdDelete, MdDetails, MdEdit } from 'react-icons/md';

const HomePage = () => {

    const [blog, setblog] = useState([]);
    console.log("blog", blog)

    useEffect(() => {
        GetAllBlogs();
    })

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this blog?")) return;

        const response = await fetch(`http://localhost:3001/api/blogs/deleteBlogs/${id}`, {
            method: "POST"
        });

        if (response.ok) {
            alert("Blog deleted successfully!");
            GetAllBlogs();
        } else {
            console.error("Delete failed");
        }
    };

    const handleEdit = (id) => {
        window.location.href = `/Blogs/Edit/${id}`;
    };

    const GetAllBlogs = async (e) => {

        const response = await fetch('http://localhost:3001/api/blogs', {
            method: 'GET',

        });

        if (response.ok) {
            const result = await response.json();
            console.log("result", result)
            setblog(result.data)
        } else {
            // Handle error
            console.error('Submission failed');
        }
    };
    return (
        <> 
        <div className='d-flex justify-content-between align-items-center w-75  m-auto mt-3'>
            <h1>Blogs</h1>

            <a type="button" className="btn btn-primary" href="/Blogs">Add New Blog</a>

        </div>
            <div className='d-flex justify-content-center align-items-start flex-column m-auto p-4 w-75 fs-5'>

                <table className="table ">
                    <thead>
                        <tr>
                            <th scope="col">Title</th>
                            <th scope="col">Author</th>
                            <th scope="col">Content</th>
                            <th scope="col">Rating</th>
                            <th scope="col">Image</th>
                            <th scope="col sticky">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {blog.map((item, index) => (
                            <tr key={index}>
                                <td>{item.title}</td>
                                <td>{item.author}</td>
                                <td>{item.content}</td>
                                <td>{item.rating}</td>
                                <td>
                                    <img
                                        src={`http://localhost:3001${encodeURI(item.imageUrL)}`}
                                        width="60"
                                    />
                                </td>
                                <td >
                                    <Link className='btn btn-sm btn-danger me-2' href={`/Blogs/edit/${item._id}`}>
                                        <MdEdit size={20} />
                                    </Link>
                                    <button className='btn btn-sm btn-danger' onClick={() => handleDelete(item._id)}>
                                        <MdDelete size={20} />
                                    </button>

                                     <button className='btn btn-sm btn-danger ms-2' onClick={() => handleDetails(item._id)}>
                                        <MdDetails size={20} />
                                    </button>

                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </>

    )
}

export default HomePage
