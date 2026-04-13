const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png","image/jpg","image/jpeg","image/webp"];
  if(allowed.includes(file.mimetype)){
    cb(null,true);
  } else {
    cb(new Error("Only images allowed"));
  }
};

const upload = multer({
  storage,
  limits:{ fileSize: 50 * 1024 * 1024 },
  fileFilter
});

module.exports = upload;