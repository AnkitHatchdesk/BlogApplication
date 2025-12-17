import mongoose from "mongoose";
import { Blog } from "../Models/Blog.js";


const blogModel = mongoose.model('Blog', Blog);

class BlogRepository {
   
  async createBlog(title, author, content, rating, imageUrL) {
    try {
      const result = await blogModel.create({ title, author, content, rating, imageUrL });
      const saveBlog = await result.save();
      return saveBlog;
    } catch (err) {
      console.error("Error creating blog:", err);
      return { success: false, error: err.message || "Something went wrong" };
    }
  }

  async getAll() {
    const blogs = await blogModel.find();
    return blogs;
  }
   async update(id, updateData) {
        return await blogModel.findByIdAndUpdate(id, updateData, { new: true });
    }

  async getById(id) {
    const blogs = await blogModel.findById(id)
    console.log("BLOGS" , blogs);
    return blogs;
  }

  async delete(id) {
    const isDeleted = await blogModel.findOneAndDelete({ _id: new mongoose.Types.ObjectId(id) });
    return isDeleted;
  }
}

export default BlogRepository;
