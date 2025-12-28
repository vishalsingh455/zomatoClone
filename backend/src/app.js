// create server

import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from './routes/auth.routes.js'
import foodRoutes from './routes/food.routes.js'
import foodPartnerRoutes from './routes/food-partner.routes.js'
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()
const app = express();
app.use(cookieParser())
app.use(express.json())
app.use(
    cors({
        origin: "http://localhost:5173", // 👈 EXACT frontend URL
        credentials: true,               // 👈 REQUIRED
    })
);


app.use('/api/auth', authRoutes)
app.use('/api/food', foodRoutes)
app.use('/api/food-partner', foodPartnerRoutes)

app.get('/', (req, res) => {
    res.send("Hello world")
})
export default app;