import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
    const { fullName, email, password } = req.body;
    try {
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters long" });
        }
    
        const user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" } );
    
        const newUser = new User({
            fullName,
            email,
            password,
        })

        if (newUser) {
            generateToken(newUser._id, res);
            await newUser.save();

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            password: newUser.password,
            phoneNumber: newUser.phoneNumber,
            bio: newUser.bio,
            profilePic: newUser.profilePic,
        });
        } else {
            res.status(400).json({ message: "User creation failed" });
        }
    } catch (error) {
        console.log("Error in signup controller:", error.message);
        res.status(500).json({ 
            message: "Internal server error",
            error: error.message 
        });
    }
}

export const login = async (req, res) => {
    const  { email, password } = req.body;
    try {
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: "Invalid Credentials" });
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) return res.status(400).json({ message: "Invalid Credentials" });

        generateToken(user._id, res);

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            bio: user.bio,
            profilePic: user.profilePic,
        })
    } catch (error) {
        console.log("Error in Login controller:", error.message);
        res.status(500).josn({ 
            message: "Internal server error", 
            error: error.message,
        });
    }
}

export const logout = async (req, res) => {
    try {
        res.cookie("jwt", "", { maxAge: 0 });
        res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.log("Error in Logout controller:", error.message);
        res.status(500).json({ 
            message: "Internal server error", 
            error: error.message,
        });
    }
}

export const updateProfile = async (req, res) => {
    const { profilePic } = req.body;
    if (!profilePic) return res.status(400).json({ message: "Profile picture is required" });

    try {
        const userId = req.user._id;
        const uploadedResponse = await cloudinary.uploader.upload(profilePic);

        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            { profilePic: uploadedResponse.secure_url }, 
            { new: true },
        );

        res.status(200).json(updatedUser);
    } catch (error) {
        console.log("Error in updateProfile controller:", error.message);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        })
    }
}

export const checkAuth = (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        console.log("Error in checkAuth controller:", error.message);
        res.status(500).json({
            message: "Internal server error",
            error: error.message,
        });
    }
}