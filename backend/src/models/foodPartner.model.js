import mongoose, { mongo } from "mongoose"

const foodPartnerSchema = new mongoose.Schema({
    restaurantName
        : {
        type: String,
        required: true
    },
    ownerName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String
    }
}, { timestamps: true })

export const Foodpartner = mongoose.model("Foodpartner", foodPartnerSchema)