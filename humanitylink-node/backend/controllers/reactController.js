const db = require("../config/db");

exports.reactPost = (req,res)=>{

  const {user_id,post_id,type} = req.body;

  const check = `
  SELECT * FROM reacts WHERE user_id=? AND post_id=?
  `;

  db.query(check,[user_id,post_id],(err,result)=>{

    if(result.length>0){
      return res.json({
        success:false,
        message:"Already reacted"
      });
    }

    const sql = `
    INSERT INTO reacts (user_id,post_id,type)
    VALUES (?,?,?)
    `;

    db.query(sql,[user_id,post_id,type],(err)=>{

      if(err) return res.status(500).json(err);

      res.json({
        success:true,
        message:"Reaction added"
      });

    });

  });

};