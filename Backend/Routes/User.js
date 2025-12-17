import express from 'express';
import UserController from '../Controller/UserController.js';
import auth from '../Middleware/auth.js';


 const authRouter = express.Router();

const userController = new UserController();

authRouter.post("/SignUp", (req, res, next) => {

    userController.SignUp(req, res, next)
})

authRouter.post("/create-admin", (req, res, next) => {

    userController.createAdmin(req, res, next)
})

authRouter.post("/login", (req, res, next) => {

    userController.login(req, res, next)
})

authRouter.put("/Updateprofile", auth ,(req, res, next) => {

    userController.profile(req, res, next)
})

authRouter.get("/profile", auth ,(req, res, next) => {

    userController.profile(req, res, next)
})

export default authRouter;

