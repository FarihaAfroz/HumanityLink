const express = require("express");
const router = express.Router();
const db = require("../config/db");

/*
CREATE NOTIFICATION
*/

router.post("/create",(req,res)=>{

  const {user_id,type,message,link} = req.body;

  const sql =
  "INSERT INTO notifications (user_id,type,message,link,is_read) VALUES (?,?,?,?,0)";

  db.query(sql,[user_id,type,message,link],(err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      success:true,
      message:"Notification created"
    });

  });

});


/*
GET USER NOTIFICATIONS
*/

router.get("/user/:id",(req,res)=>{

  const userId = req.params.id;

  const sql =
  "SELECT * FROM notifications WHERE user_id=? ORDER BY id DESC";

  db.query(sql,[userId],(err,results)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      success:true,
      notifications:results
    });

  });

});


/*
MARK AS READ
*/

router.post("/read",(req,res)=>{

  const {notification_id} = req.body;

  db.query(
    "UPDATE notifications SET is_read=1 WHERE id=?",
    [notification_id],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Notification marked as read"
      });

    }
  );

});


/*
GET UNREAD COUNT (RED DOT)
*/

router.get("/unread/:user_id",(req,res)=>{

  const userId = req.params.user_id;

  db.query(
    "SELECT COUNT(*) AS total FROM notifications WHERE user_id=? AND is_read=0",
    [userId],
    (err,results)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json(results[0]);

    }
  );

});


module.exports = router;