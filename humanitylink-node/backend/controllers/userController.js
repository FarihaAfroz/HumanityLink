const db = require("../config/db");


/* GET USER PROFILE */

exports.getUser=(req,res)=>{

const id=req.params.id;

const sql="SELECT id,name,email,phone FROM users WHERE id=?";

db.query(sql,[id],(err,results)=>{

if(err){
return res.status(500).json(err);
}

if(results.length===0){

return res.json({
success:false,
message:"User not found"
});

}

res.json(results[0]);

});

};



/* UPDATE USER */

exports.updateUser=(req,res)=>{

const id=req.params.id;

const {name,phone}=req.body;

const sql="UPDATE users SET name=?, phone=? WHERE id=?";

db.query(sql,[name,phone,id],(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json({
success:true,
message:"Profile updated"
});

});

};



/* DELETE USER */

exports.deleteUser=(req,res)=>{

const id=req.params.id;

const sql="DELETE FROM users WHERE id=?";

db.query(sql,[id],(err,result)=>{

if(err){
return res.status(500).json(err);
}

res.json({
success:true,
message:"User deleted"
});

});

};