import express from "express";
import connectDB from "./Config/db.js";
import cors from "cors";
import blogRouter from "./Routes/Blog.js";
import authRouter from "./Routes/User.js";

import dotenv from "dotenv"



const app = express();

// ✅ CORS MUST be first middleware
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type" , "Authorization"],
}));


dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/Uploads', express.static('Uploads'));
app.use(express.static('public'));

// Routes
app.use("/api/blogs", blogRouter);
app.use("/api/users", authRouter);

const port = 3001;
app.listen(port, () => {
    connectDB();
    console.log(`Server is Listening : ${port}`);
});
