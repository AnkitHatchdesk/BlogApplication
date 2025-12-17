'use client'

import { redirect } from 'next/dist/server/api-utils';
import React, { useState } from 'react'
import { useRouter } from "next/navigation";


const AddBlog = () => {
    const router = useRouter();

    const [formData, setFormData] = useState(
        {
            title: '',
            author: '',
            rating: '',
            content: '',
            imageUrL: null,

        }
    );

   const handleFileChange = (e) => {
    setFormData({
      ...formData,
      imageUrL: e.target.files[0]
    });
  };


    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("title", formData.title);
        data.append("author", formData.author);
        data.append("rating", formData.rating);
        data.append("content", formData.content);
        data.append("imageUrL", formData.imageUrL);

        console.log("data",data)

        const response = await fetch('http://localhost:3001/api/blogs/CreateBlogs', {
            method: 'POST',
            body: data,
        });

        if (response.ok) {
            const result = await response.json();
            if(result){
               router.push("/Blogs");
            }
        } else {
            // Handle error
            console.error('Submission failed');
        }
    };

    return (
        <div className='w-50 m-auto'>
            <h1 className='mt-3'>Blog Form </h1>
            <form className="row g-3 mt-5" onSubmit={handleSubmit}>
                <div className="col-md-12">
                    <label htmlFor="inputTitle" className="form-label">Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" id="inputTitle" required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="inputAuthor" className="form-label">Author</label>
                    <input type="Author" name="author" value={formData.author} onChange={handleChange} className="form-control" id="inputAuthor" required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="inputrating" className="form-label">Rating</label>
                    <input type="number" name="rating" value={formData.rating} onChange={handleChange} className="form-control" id="inputrating" placeholder="Enter Rating" min={0} required />
                </div>

                <div className="col-12">
                    <label htmlFor="inputContent" className="form-label">Content</label>
                    <textarea type="text" name="content" value={formData.content} onChange={handleChange} className="form-control" id="inputContent" placeholder="Enter Content " required />
                </div>

                <div className="col-12">
                    <label htmlFor="inputImage" className="form-label">Image</label>
                    <input type="file" name="imageUrL"  onChange={handleFileChange} className="form-control" id="inputImage" />
                </div>

                <div className="col-12">
                    <button type="submit" className="btn btn-primary">Save</button>
                </div>
            </form>
        </div>
    )
}

export default AddBlog
