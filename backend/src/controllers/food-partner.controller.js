import { Foodpartner } from "../models/foodPartner.model.js";
import { Food } from "../models/food.model.js";

const getFoodPartnerById = async (req, res) => {
    try {
        const foodPartnerId = req.params.id;
    
        const foodPartner = await Foodpartner.findById(foodPartnerId).select("-password")
        const food = await Food.find({foodPartner:foodPartnerId})
    
        if(!foodPartner) {
            return res
            .status(400)
            .json({
                success:false,
                message:"Food partner not found..."
            })
        }
    
        return res
        .status(200)
        .json({
            success:true,
            message:"Food partner fetched successfully...",
            data:{
                foodPartner, 
                food
            }
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while getting food partner"
        })
    }
}
export {getFoodPartnerById}