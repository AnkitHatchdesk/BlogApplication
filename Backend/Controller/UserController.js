import UserRepository from "../Repository/User.js";

import jwt from "jsonwebtoken"



export default class UserController {

    constructor() {
        this.userRepository = new UserRepository();
    }

    async SignUp(req, res, next) {

        try {
            const result = await this.userRepository.SignUp(req.body);
            res.status(201).json({ success: true, data: result });

        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async createAdmin(req, res) {
        try {
            const admin = await this.userRepository.SignUp(req.body, true);
            res.status(201).json({ success: true, data: admin });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }


    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await this.userRepository.findByEmail(email);
            console.log("user login", user)
            if (!user) {
                return res.status(401).json({ message: "Invalid credentials" });
            }

            if (user.password !== password) {
                return res.status(401).json({ message: "Invalid credentials" });
            }

            console.log("jwt", process.env.JWT_SECRET)

            const token = jwt.sign({
                id: user._id,
                email: user.email,
                password: user.password,
                role: user.role,
                firstname: user.firstname,
                lastname: user.lastname
            },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            )

            res.json({
                success: true,
                message: `${user.role} login successfully`,
                token,
                user: {
                    id: user._id,
                    email: user.email,
                    role: user.role,
                    firstname: user.firstname,
                    lastname: user.lastname
                }
            });

        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

  async profile(req, res) {
    try {
        const userId = req.user.id;
        const user = await this.userRepository.GetById(userId);

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.json({
            success: true,
            data: {
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("PROFILE ERROR:", error);
        res.status(500).json({ success: false, message: error.message });
    }
}

    async profile(req, res) {

        try {
            const userId = req.user?.id
            console.log("userid", userId)
            const user = await this.userRepository.Updateprofile(userId, req.body);

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.json({
                success: true,
                data: user
            });

        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }

    }

}