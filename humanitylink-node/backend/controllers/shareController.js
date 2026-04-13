const db = require("../config/db");

exports.sharePost = (req,res)=>{

  const {user_id,post_id,type} = req.body;

  const sql = `
  INSERT INTO shares (user_id,post_id,type)
  VALUES (?,?,?)
  `;

  db.query(sql,[user_id,post_id,type],(err)=>{

    if(err) return res.status(500).json(err);

    res.json({
      success:true,
      message:"Post shared"
    });

  });

};