import BlogRepository from "../Repository/blog.js";


export default class BlogController {
    constructor() {
        this.blogRepository = new BlogRepository();
    }

    async getAllBlogs(req, res, next) {
        try {
            const blogs = await this.blogRepository.getAll();
            res.status(201).json({ success: true, data: blogs });
        } catch (err) {
            console.error(err);
            res.status(500).send("Something went wrong");
        }
    }

    async createBlog(req, res) {
        try {
            const { title, author, content, rating } = req.body;
            const imageUrL = req.file ? `/uploads/${req.file.filename}` : null;

            const blog = await this.blogRepository.createBlog(
                title,
                author,
                content,
                rating,
                imageUrL
            );

            res.status(201).json({ success: true, data: blog });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async updatedBlogs(req, res, next) {
        try {
            const { id } = req.params;

            const updateData = {
                title: req.body.title,
                author: req.body.author,
                content: req.body.content,
                rating: req.body.rating,
            };

           if (req.file) {
    updateData.imageUrL = `/uploads/${req.file.filename}`;
}


            const updated = await this.blogRepository.update(id, updateData);

            res.status(200).json({ success: true, data: updated });
        } catch (err) {
            console.log(err);
            res.status(500).json({ success: false, message: "Update failed" });
        }
    }


    async getById(req, res, next) {
        const { id } = req.params
        console.log('ID', id);
        const blogFound = await this.blogRepository.getById(id)
        console.log("BLOGFOUND", blogFound);
        if (blogFound) {
            res.status(201).json({ success: true, data: blogFound });
        } else {
            res.status(401).send("blogs not found")
        }
    }

    async deleteBlogs(req, res) {
        const id = req.params.id;
        const isDeleted = await this.blogRepository.delete(id)
        if (!isDeleted) {
            res.status(401).send("blog not found")
        } else {
            const blogs = await this.blogRepository.getAll();
            res.status(201).json({ success: true, data: isDeleted });
        }
    }

}
