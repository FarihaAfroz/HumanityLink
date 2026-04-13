const db = require("../config/db");

/* CREATE POST */
exports.createPost = (req, res) => {
  const { user_id, title, description, category, urgency } = req.body;

  let image = null;

  if (req.file) {
    image = req.file.filename;
  }

  const sql = `
  INSERT INTO posts
  (user_id,title,description,category,urgency,image)
  VALUES (?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [user_id, title, description, category, urgency, image],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Post created successfully",
      });
    }
  );
};

/* GET POSTS (WITH USER NAME) */
exports.getPosts = (req, res) => {
  const sql = `
  SELECT posts.*,
  users.firstName,
  users.lastName
  FROM posts
  JOIN users
  ON posts.user_id = users.id
  ORDER BY posts.id DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

/* DELETE POST */
exports.deletePost = (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM posts WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);

    res.json({
      success: true,
      message: "Post deleted",
    });
  });
};