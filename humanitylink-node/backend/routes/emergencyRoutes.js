const express = require("express");
const router = express.Router();
const db = require("../config/db");

/* =========================
CREATE EMERGENCY ALERT
========================= */

router.post("/create",(req,res)=>{

  const {user_id,type,location,details,urgency} = req.body;

  const sql =
  `INSERT INTO emergencies
  (user_id,type,location,details,urgency,status)
  VALUES (?,?,?,?,?,'active')`;

  db.query(
    sql,
    [user_id,type,location,details,urgency],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Emergency alert created"
      });

    }
  );

});


/* =========================
GET ALL EMERGENCIES
========================= */

router.get("/all",(req,res)=>{

  const sql =
  `SELECT emergencies.*,
  users.firstName,
  users.lastName
  FROM emergencies
  JOIN users
  ON emergencies.user_id = users.id
  ORDER BY emergencies.id DESC`;

  db.query(sql,(err,results)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json(results);

  });

});


/* =========================
MARK EMERGENCY SOLVED
========================= */

router.post("/resolve",(req,res)=>{

  const {emergency_id} = req.body;

  db.query(
    "UPDATE emergencies SET status='resolved' WHERE id=?",
    [emergency_id],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Emergency resolved"
      });

    }
  );

});


/* =========================
DELETE EMERGENCY
========================= */

router.delete("/delete/:id",(req,res)=>{

  const emergencyId = req.params.id;

  db.query(
    "DELETE FROM emergencies WHERE id=?",
    [emergencyId],
    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true,
        message:"Emergency deleted"
      });

    }
  );

});


module.exports = router;