const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
   destination: (req, file, cb) => {
      const dir = path.join(process.cwd(), "uploads");
      fs.mkdirSync(dir, { recursive: true }); // tạo thư mục nếu chưa có
      cb(null, dir);
   },
   filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
      cb(null, uniqueName);
   },
});

// Chỉ cho phép file ảnh (jpg, jpeg, png)
const fileFilter = (req, file, cb) => {
   const allowedTypes = /jpeg|jpg|png|gif|webp|svg|bmp|tiff|heic|heif/;
   const ext = path.extname(file.originalname).toLowerCase();
   if (allowedTypes.test(ext)) {
      cb(null, true);
   } else {
      cb(new Error("Chỉ được upload file ảnh (jpg, jpeg, png)!"), false);
   }
};

// Instance multer
const upload = multer({
   storage,
   fileFilter,
   limits: { fileSize: 3 * 1024 * 1024 }, // Giới hạn 3MB
});

module.exports = upload;
