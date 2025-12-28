import { User } from "../models/user.model.js";
import { Foodpartner } from "../models/foodPartner.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'

const registerUser = async(req, res) => {
    try {
        const {fullName, email, password} = req.body
    
        const isUserAlreadyExists = await User.findOne({email})
    
        if(isUserAlreadyExists) {
            return res
            .status(400)
            .json({
                "success":false,
                "message":"User already Exists"
            })
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const user = new User({
            fullName,
            email,
            password:hashedPassword
        })
    
        await user.save()
    
    
        const token = jwt.sign({
            id:user._id
        }, process.env.JWT_SECRET)
    
        res.cookie("token", token)
    
        return res
        .status(201)
        .json({
            "success":true,
            "message":"User registered successfully",
            data:{
                _id: user._id,
                email: user.email,
                fullName: user.fullName
            }
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success:true,
            message:"Server error while user registration"
        })
    }
}

const loginUser = async(req, res) => {
    try {
        const {email, password} = req.body
    
        // checking user exists or not
        const user = await User.findOne({email}); //return completer user object
        // console.log(isUserExists)
    
        if(!user) {
            return res
            .status(400)
            .json({
                success:false,
                message:"User does not exists"
            })
        }
    
        //checking password is correct or not
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
    
        if(!isPasswordCorrect) {
            return res
            .status(400)
            .json({
                success:false,
                message:"incorrect password"
            })
        }
    
        const token = jwt.sign({
            id:user._id
            
        }, process.env.JWT_SECRET)
        res.cookie("token", token)
    
        return res
        .status(200)
        .json({
            success: true,
            message: "user logged in successfully",
            data: {
                _id:user._id,
                email,
                fullName:user.fullName
    
            }
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while user login"
        })
    } 


}

const logoutUser = async (req, res) => {
    try {
        res.clearCookie("token")
    
        return res
        .status(200)
        .json({
            success:true,
            message:"User logged out successfully..."
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while user logout"
        })
    }
}

const registerFoodPartner = async(req, res) => {
    try {
        const { restaurantName, ownerName, email, phone, address, password} = req.body
    
        const isFoodPartnerAlreadyExists = await Foodpartner.findOne({email})
        if(isFoodPartnerAlreadyExists) {
            return res
            .status(400)
            .json({
                success:false,
                message:"Food partner already exists"
            })
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const foodpartner = new Foodpartner({
            restaurantName,
            ownerName, 
            email, 
            password:hashedPassword,
            phone,
            address,
        })
    
        await foodpartner.save();
    
        const token = jwt.sign({
            id:foodpartner._id
        },process.env.JWT_SECRET)
    
        res.cookie("token", token)
    
        return res
        .status(200)
        .json({
            success:true,
            message:"Food partner registered successfully",
            data: {
                _id:foodpartner._id,
                restaurantName,
                ownerName, 
                email,
                phone,
                address
            }
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while food-partner registration"
        })
    }


}

const loginFoodPartner = async(req, res) => {
    try {
        const {email, password} = req.body
    
        const foodPartner = await Foodpartner.findOne({email})
        if(!foodPartner) {
            return res
            .status(400)
            .json({
                success:false,
                message:"invalid email or password"
            })
        }
    
        const isPasswordCorrect = await bcrypt.compare(password, foodPartner.password)
    
        if(!isPasswordCorrect) {
            return res
            .status(400)
            .json({
                success:false,
                message: "invalid email or password"
            })
        }
    
        const token = jwt.sign({
            id:foodPartner._id
        },process.env.JWT_SECRET)
    
        res.cookie("token", token)
        return res
        .status(200)
        .json({
            success:true,
            message:"food partner logged in successfully...",
            data:{
                _id:foodPartner._id,
                name:foodPartner.name,
                email
            }
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while food-partner login"
        })
    }
}

const logoutFoodPartner = (req, res) => {
    try {
        res.clearCookie("token")
        return res
        .status(200)
        .json({
            success:true,
            message:"food partner logged out successfully..."
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while food-partner login"
        })
    }
}

export {registerUser, loginUser, logoutUser, registerFoodPartner, loginFoodPartner, logoutFoodPartner}