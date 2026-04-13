const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================
CREATE COMMENT
========================= */

router.post("/create", (req, res) => {

  const { post_id, user_id, comment, parent_id } = req.body;

  if(!comment){
    return res.json({
      success:false,
      message:"Comment cannot be empty"
    });
  }

  const sql =
  `INSERT INTO comments
  (post_id,user_id,comment,parent_id)
  VALUES (?,?,?,?)`;

  db.query(
    sql,
    [post_id,user_id,comment,parent_id || null],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Comment added"
      });

    }
  );

});


/* =========================
GET COMMENTS (WITH USER NAME)
========================= */

router.get("/post/:id",(req,res)=>{

  const postId = req.params.id;

  const sql =
  `SELECT comments.*,
  users.firstName,
  users.lastName
  FROM comments
  JOIN users
  ON comments.user_id = users.id
  WHERE comments.post_id=?
  ORDER BY comments.id DESC`;

  db.query(sql,[postId],(err,results)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json(results);

  });

});


/* =========================
DELETE COMMENT
========================= */

router.delete("/delete/:id",(req,res)=>{

  const commentId = req.params.id;

  db.query(
    "DELETE FROM comments WHERE id=?",
    [commentId],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Comment deleted"
      });

    }
  );

});


/* =========================
COMMENT REACT (LIKE/DISLIKE)
========================= */

router.post("/react",(req,res)=>{

  const {user_id,comment_id,type} = req.body;

  const check =
  "SELECT * FROM comment_reacts WHERE user_id=? AND comment_id=?";

  db.query(check,[user_id,comment_id],(err,results)=>{

    if(results.length > 0){

      return res.json({
        success:false,
        message:"Already reacted"
      });

    }

    const sql =
    "INSERT INTO comment_reacts (user_id,comment_id,type) VALUES (?,?,?)";

    db.query(sql,[user_id,comment_id,type],(err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Reaction added"
      });

    });

  });

});


/* =========================
GET COMMENT COUNT
========================= */

router.get("/count/:post_id",(req,res)=>{

  const postId = req.params.post_id;

  db.query(
    "SELECT COUNT(*) AS total FROM comments WHERE post_id=?",
    [postId],
    (err,results)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json(results[0]);

    }
  );

});


module.exports = router;