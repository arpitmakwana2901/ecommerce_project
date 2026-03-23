import express from 'express'
import 'dotenv/config'
import connectDB from './config/db.js'
import userRouter from './routes/userRouter.js'
import cors from 'cors'
import productRouter from './routes/productRouter.js'
import cartRouter from './routes/cartRouter.js'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(express.urlencoded({ extended: true })) 
app.use(express.json())

// Static files serve karo uploads folder se
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))


app.use('/api/v1/user', userRouter)
app.use('/api/v1/product', productRouter)
app.use('/api/v1/cart', cartRouter)

app.listen(process.env.PORT, (err) => {
    if (err) {
        console.log("server is not connected")
    }
    connectDB()
    console.log("server is connected:", process.env.PORT)
})