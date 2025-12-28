import jwt from "jsonwebtoken";
import { Foodpartner } from "../models/foodPartner.model.js";
import { User } from "../models/user.model.js";

const authFoodPartnerMiddleware = async (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res
        .status(401)
        .json({
            success:false,
            message:"Unauthorized Access"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET) // return token data in object

        const foodPartner = await Foodpartner.findById(decoded.id).select("-password");
        req.foodPartner = foodPartner
        next()

    } catch (error) {
        return res
        .status(401)
        .json({
            success:false,
            message:"Invalid Token"
        })
    }


}

const authUserMiddleware = async(req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res
        .status(401)
        .json({
            success:false,
            message:"Unauthorized access"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await User.findById(decoded.id).select("-password")
        req.user = user
        next()
    } catch (error) {
        return res
        .status(401)
        .json({
            success: false,
            message: "Invalid Token"
        })
    }
}

export {authFoodPartnerMiddleware, authUserMiddleware}