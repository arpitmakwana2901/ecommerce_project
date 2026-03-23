import express from 'express'
import { addProduct, deleteProduct, getAllProduct, updateProduct } from '../controllers/productController.js'
import { isAuthenticated } from '../middleware/isAuthenticated.js'
import { multipleUpload } from '../middleware/multer.js'

const productRouter = express.Router()

productRouter.post('/add', isAuthenticated, multipleUpload, addProduct)
productRouter.get('/getallproducts', getAllProduct)
productRouter.delete('/delete/:productId', isAuthenticated, deleteProduct)
productRouter.put('/update/:productId', isAuthenticated, multipleUpload, updateProduct)

export default productRouter