import multer from "multer"
import path from "path"
import fs from "fs"

// uploads folder create karo agar nahi hai
const uploadDir = "uploads"
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir)
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9)
        cb(null, uniqueName + path.extname(file.originalname))
    }
})

// single upload
export const singleUpload = multer({ storage }).single("file")

// multiple upload - field name must be "images"
export const multipleUpload = multer({ storage }).array("images", 5)
