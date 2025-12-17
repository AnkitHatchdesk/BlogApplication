"use client";

import { useParams } from "next/navigation";
import { useState, useEffect } from "react";

export default function EditBlog() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    content: "",
    rating: "",
    imageUrL: "",
  });

  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    const response = await fetch(`http://localhost:3001/api/blogs/getById/${id}`);
    const result = await response.json();

    if (response.ok) {
      setFormData(result.data);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("author", formData.author);
    data.append("content", formData.content);
    data.append("rating", formData.rating);

    if (imageFile) {
      data.append("imageUrL", imageFile);
    }

    console.log("data", data)
    const response = await fetch(
      `http://localhost:3001/api/blogs/updateBlogs/${id}`,
      {
        method: "POST",
        body: data,
      }
    );
    console.log("response update", response)

    if (response.ok) {
      alert("Blog Updated Successfully!");
      window.location.href = "/";
    }
  };

  return (
    <div className='w-50 m-auto'>
      <div >
        <h1>Edit Blogs</h1>
      </div>

      <form   onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            name="title"
            className="form-control"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Author</label>
          <input
            name="author"
            className="form-control"
            value={formData.author}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea
            name="content"
            className="form-control"
            value={formData.content}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Rating</label>
          <input
            name="rating"
            type="number"
            className="form-control"
            value={formData.rating}
            onChange={handleChange}
          />
        </div>

        {/* Existing Image Preview */}
        {formData.imageUrL && (
          <div className="mb-3">
            <label className="form-label">Current Image</label>
            <br />
            <img
              src={`http://localhost:3001/${formData.imageUrL}`}
              alt="Blog"
              width="150"
              style={{ borderRadius: 5 }}
            />
          </div>
        )}

        {/* Upload New Image */}
        <div className="mb-3">
          <label className="form-label">Upload New Image</label>
          <input
            type="file"
            name="imageUrL"
            className="form-control"
            onChange={handleImageChange}
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Update Blog
        </button>
      </form>
    </div>
  );
}
