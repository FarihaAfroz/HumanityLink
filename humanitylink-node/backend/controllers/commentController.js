const db = require("../config/db");


/* ADD COMMENT */

exports.addComment = (req,res)=>{

const {post_id,user,comment}=req.body;

if(!comment){

return res.status(400).json({
success:false,
message:"Comment required"
});

}

const sql="INSERT INTO comments (post_id,user,comment) VALUES (?,?,?)";

db.query(sql,[post_id,user,comment],(err,result)=>{

if(err){

return res.status(500).json({
success:false,
message:"Database error"
});

}

res.json({
success:true,
message:"Comment added"
});

});

};



/* GET COMMENTS */

exports.getComments=(req,res)=>{

const post_id=req.params.post_id;

const sql="SELECT * FROM comments WHERE post_id=? ORDER BY created_at DESC";

db.query(sql,[post_id],(err,results)=>{

if(err){
return res.status(500).json(err);
}

res.json(results);

});

};



/* DELETE COMMENT */

exports.deleteComment=(req,res)=>{

const id=req.params.id;

const sql="DELETE FROM comments WHERE id=?";

db.query(sql,[id],(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json({
success:true,
message:"Comment deleted"
});

});

};