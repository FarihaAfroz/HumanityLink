const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const postController = require("../controllers/postController");
const { reactPost } = require("../controllers/reactController");
const { sharePost } = require("../controllers/shareController");

/* CREATE POST (WITH IMAGE) */
router.post("/create", upload.single("image"), postController.createPost);

/* GET ALL POSTS */
router.get("/all", postController.getPosts);

/* DELETE POST */
router.delete("/delete/:id", postController.deletePost);

/* SHARE POST */
router.post("/share", sharePost);

/* GET REACT COUNT */
router.get("/reacts/:post_id", (req, res) => {
  const db = require("../config/db");
  const postId = req.params.post_id;

  db.query(
    "SELECT COUNT(*) AS total FROM reacts WHERE post_id=?",
    [postId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
});

/* GET SHARE COUNT */
router.get("/shares/:post_id", (req, res) => {
  const db = require("../config/db");
  const postId = req.params.post_id;

  db.query(
    "SELECT COUNT(*) AS total FROM shares WHERE post_id=?",
    [postId],
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
});

/* UPLOAD IMAGE */
router.post("/create", upload.single("image"), (req,res)=>{

const { user_id, description, category } = req.body

const image = req.file ? req.file.filename : null

const sql = `
INSERT INTO posts (user_id, description, category, image)
VALUES (?,?,?,?)
`

db.query(sql,[user_id,description,category,image],(err,result)=>{

if(err) return res.status(500).json(err)

res.json({

success:true,
message:"Post created"

})

})

})

router.get("/all",(req,res)=>{

const sql = `
SELECT posts.*, users.name
FROM posts
JOIN users ON posts.user_id = users.id
ORDER BY posts.id DESC
`

db.query(sql,(err,result)=>{

if(err) return res.status(500).json(err)

res.json(result)

})

})

/* REACT TO POST */
router.post("/react", reactPost);

module.exports = router;