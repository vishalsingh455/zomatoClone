import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
    name: {
        type:String, 
        required:true
    },
    video: {
        type:String, 
        required:true
    },
    description : {
        type:String
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Foodpartner"
    },
    price: {
        type:String
    },
    category:{
        type:String
    },
    prepTime:{
        type:String
    },
    likeCount: {
        type:Number,
        default:0
    }
})

export const Food = mongoose.model("Food", foodSchema)