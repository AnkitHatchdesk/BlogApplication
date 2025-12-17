

import User from "../Models/User.js";

class UserRepository {

    async SignUp(data, isAdmin = false) {

        try {
            const userData = {
                ...data,
                role: isAdmin ? "admin" : "user"
            };
            const result = await User.create(userData)
            const user = await result.save();
            return user;
        } catch (error) {
            console.error("Error creating user:", error);
            return { success: false, error: error.message || "Something went wrong" };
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

    async findByEmail(email) {

        const user = await User.findOne({ email });
        return user;

    }

    async GetById(userId) {
        if (!userId) throw new Error("UserId is required");
        const result = await User.findById(userId);
        return result;
    }


    async Updateprofile(userId, data) {
        try {
            const updatedUser = await User.findByIdAndUpdate(
                userId,
                {
                    $set: {
                        firstname: data.firstname,
                        lastname: data.lastname,
                        email: data.email
                    }
                },
                { new: true, runValidators: true }
            );
             return updatedUser;

        } catch (error) {
            throw error;
        }
    }
}

export default UserRepository;