import express from "express";
import { authFoodPartnerMiddleware, authUserMiddleware } from "../middlewares/auth.middleware.js";

import { createFood, getFoodItems, getSavedFoods, likeFood, saveFood } from "../controllers/food.controller.js";
import multer from 'multer'

const router = express.Router()

const upload = multer({
    storage: multer.memoryStorage()
})


// POST api/food/ [protected]
router.post('/', authFoodPartnerMiddleware, upload.single("video") ,createFood)
router.get('/', authUserMiddleware, getFoodItems)
router.post('/like/:id', authUserMiddleware, likeFood)
router.post('/save/:id', authUserMiddleware, saveFood)
router.get('/saved', authUserMiddleware, getSavedFoods)





export default router