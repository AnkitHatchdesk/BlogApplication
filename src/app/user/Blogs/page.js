'use client'


import React, { useEffect, useState } from 'react'



const page = () => {
    const [blog, setblog] = useState([]);

    useEffect(() => {
        GetAllBlogs();
    })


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
        <div className='container'>
            <div className='row mt-3'>
                <h3>All Blogs</h3>
                {blog.map((item, index) => (
                    <div className='col mt-3'>
                        <div className="card" style={{ width: "18rem" , height:"2rem"}}>
                            <img  src={`http://localhost:3001${encodeURI(item.imageUrL)}`} className="card-img-top" alt="..."  style={{height:"200px"}}/>
                            <div className="card-body">
                                <h5 className="card-title"  key={item.id}>{item.title}</h5>
                                  <h6 >author : {item.author}</h6>
                                <p className="card-text">{item.content}</p>
                                <a href="#" className="btn btn-primary">View Detail</a>
                            </div>
                        </div>
                    </div>

                ))}
            </div>

        </div>

    )
}

export default page
