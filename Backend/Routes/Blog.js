
import express from "express";

import { upload } from "../Middleware/fileUpload.middleware.js"
import BlogController from "../Controller/BlogController.js";


const blogRouter = express.Router();
const blogController = new BlogController();

blogRouter.get("/", (req, res) => {
    blogController.getAllBlogs(req, res)
})

blogRouter.post("/CreateBlogs", upload.single('imageUrL'), (req, res, next) => {
    blogController.createBlog(req, res, next)
})

blogRouter.post(
  "/updateBlogs/:id",
  upload.single("imageUrL"),
  (req, res, next) => {
    blogController.updatedBlogs(req, res, next);
  }
);


blogRouter.get("/GetById/:id", (req, res) => {
    blogController.getById(req, res);
});


blogRouter.post("/deleteBlogs/:id", (req, res) => {
    blogController.deleteBlogs(req, res);
});





export default blogRouter;