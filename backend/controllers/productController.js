import Product from "../models/productModel.js";
import fs from "fs";
import path from "path";

export const addProduct = async(req,res) => {
    try {
        const {productName, productDesc, productPrice, category, brand} = req.body;
        const userId = req.id;

        if(!productName || !productDesc || !productPrice || !category || !brand){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        
        // Local disk se images lena (multer diskStorage)
        let productImg = [];

        if (req.files && req.files.length > 0) {
            for (let file of req.files) {
                productImg.push({
                    url: `/uploads/${file.filename}`,
                    public_id: file.filename
                });
            }
        }

        // Create product in DB
        const newProduct = await Product.create({
            userId,
            productName,
            productDesc,
            productPrice,
            category,
            brand,
            productImg
        })

        return res.status(200).json({
            success: true,
            message: "Product added Successfully",
            product: newProduct
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })   
    }
}

export const getAllProduct = async(_, res) => {
    try {
        const products = await Product.find()
        if(!products){
            return res.status(404).json({
                success: false,
                message: "No Product Available",
                products: []
            })
        }
        return res.status(200).json({
            success: true,
            products
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })      
    }
}

export const deleteProduct = async(req,res) => {
    try {
        const {productId} = req.params;

        const product = await Product.findById(productId)
        if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        // Local files delete karo
        if(product.productImg && product.productImg.length > 0){
            for(let img of product.productImg){
                const filePath = path.join("uploads", img.public_id)
                if(fs.existsSync(filePath)){
                    fs.unlinkSync(filePath)
                }
            }
        }

        // Delete from MongoDB
        await Product.findByIdAndDelete(productId)
        return res.status(200).json({
            success: true,
            message: "Product Deleted Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })      
    }
}

export const updateProduct = async(req,res) => {
    try {
        const {productId} = req.params;
        const {productName, productDesc, productPrice, category, brand, existingImages} = req.body;

        const product = await Product.findById(productId)
        if(!product){
            return res.status(404).json({
                success: false,
                message: "Product not found"
            })
        }

        let updatedImages = []

        // Purani images rakhna
        if(existingImages){
            const keepIds = JSON.parse(existingImages)
            updatedImages = product.productImg.filter((img) => keepIds.includes(img.public_id))

            // Remove ki gayi purani images ko disk se delete karo
            const removedImages = product.productImg.filter(
                (img) => !keepIds.includes(img.public_id)
            )
            for(let img of removedImages) {
                const filePath = path.join("uploads", img.public_id)
                if(fs.existsSync(filePath)){
                    fs.unlinkSync(filePath)
                }
            }
        } else {
            updatedImages = product.productImg
        }

        // Nayi images upload karo
        if(req.files && req.files.length > 0){
            for(let file of req.files){
                updatedImages.push({
                    url: `/uploads/${file.filename}`,
                    public_id: file.filename
                })
            }
        }
        
        // Product update karo
        product.productName = productName || product.productName
        product.productDesc = productDesc || product.productDesc
        product.productPrice = productPrice || product.productPrice
        product.category = category || product.category
        product.brand = brand || product.brand
        product.productImg = updatedImages

        await product.save()

        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            product
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })        
    }
}