import { Food } from "../models/food.model.js";
import { Like } from "../models/likes.model.js";
import { Save } from "../models/save.model.js";
import { uploadFile } from "../services/storage.service.js";

const createFood = async (req, res) => {
    try {
        // console.log(req.foodPartner)
        // console.log(req.body)
        const file = req.file;
    
        const url = await uploadFile(file.buffer, "paneer-tikka")
        //console.log(url)
    
    
        const food = new Food({
            name: req.body.name,
            video: url,
            description: req.body.description,
            foodPartner: req.foodPartner._id,
            price: req.body.price,
            prepTime: req.body.prepTime,
            category: req.body.category
        })
    
        await food.save()
    
        return res
            .status(201)
            .json({
                success: true,
                message: "Food created Successfullyy",
                data: food
            })
    } catch (error) {
        return res
        .status(500)
        .json({
            success: true,
            message: "Server error while creating food"
        })
    }
}

const getFoodItems = async (req, res) => {
    try {
        const userId = req.user._id;

        // 1️⃣ Get all food items
        const foods = await Food.find({}).lean();

        // 2️⃣ Get all likes of current user
        const likes = await Like.find({ user: userId }).lean();

        // 3️⃣ Get all saves of current user
        const saves = await Save.find({ user: userId }).lean();

        // 4️⃣ Convert liked food IDs into array of strings
        const likedFoodIds = likes.map(like => like.food.toString());
        const savedFoodIds = saves.map(save => save.food.toString());

        // 5️⃣ Attach isLiked and isSaved to each food
        const finalFoods = foods.map(food => ({
            ...food,
            isLiked: likedFoodIds.includes(food._id.toString()),
            isSaved: savedFoodIds.includes(food._id.toString())
        }));

        return res.status(200).json({
            success: true,
            message: "Food items fetched successfully",
            data: finalFoods
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching food items"
        });
    }
};


const likeFood = async (req, res) => {
    try {
        const foodId = req.params.id;
        const userId = req.user._id
    
        const isAlreadyLiked = await Like.findOne({
            user: userId,
            food: foodId
        })
    
        if (isAlreadyLiked) {
            await Like.deleteOne({
                user: userId,
                food: foodId
            })
    
            await Food.findByIdAndUpdate(foodId, {
                $inc: { likeCount: -1 }
            })
    
            return res
                .status(200)
                .json({
                    success: true,
                    message: "Food unlike succesfully..."
                })
        }
    
        const like = new Like({
            user: userId,
            food: foodId
        })
        await Food.findByIdAndUpdate(foodId, {
            $inc: { likeCount: 1 }
        })
    
        await like.save()
    
        return res
            .status(200)
            .json({
                success: true,
                message: "Food liked successfully..."
            })
    } catch (error) {
        return res
            .status(400)
            .json({
                success: false,
                message: `error while liking the food ${error}`
            })
    }


}

const saveFood = async (req, res) => {
    try {
        const foodId = req.params.id
        const userId = req.user._id
    
        const isAlreadySaved = await Save.findOne({
            user: userId,
            food: foodId
        })
    
        if (isAlreadySaved) {
            await Save.deleteOne({
                user: userId,
                food: foodId
            })
    
            return res
                .status(200)
                .json({
                    success: true,
                    message: "Food unsaved successfully..."
                })
        }
    
        const save = new Save({
            user: userId,
            food: foodId
        })
        await save.save()
    
        return res
        .status(200)
        .json({
            success: true,
            message: "Food saved successfully..."
        })
    } catch (error) {
        return res
            .status(400)
            .json({
                success: false,
                message: "Error while saving food"
            })
    }
}

const getSavedFoods = async (req, res) => {
    try {
        const userId = req.user._id
        const saves = await Save.find({ user: userId }).lean()

        if (!saves || saves.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No food saved",
                data: []
            })
        }

        const foodIds = saves.map(s => s.food)

        const foods = await Food.find({ _id: { $in: foodIds } }).lean()

        const likes = await Like.find({ user: userId }).lean()
        const likedFoodIds = new Set(likes.map(l => l.food.toString()))
        const savedFoodIdSet = new Set(foodIds.map(id => id.toString()))

        const finalFoods = foods.map(food => ({
            ...food,
            isSaved: savedFoodIdSet.has(food._id.toString()),
            isLiked: likedFoodIds.has(food._id.toString())
        }))

        return res.status(200).json({
            success: true,
            message: "Saved foods fetched successfully",
            data: finalFoods
        })
    } catch (error) {
        return res
        .status(500)
        .json({
            success:false,
            message:`Server error while fetching saved foods ${error}`
        })
    }


}





export { createFood, getFoodItems, likeFood, saveFood, getSavedFoods }