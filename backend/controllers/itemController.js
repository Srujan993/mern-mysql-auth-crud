const db = require('../config/db');

// CREATE
exports.createItem = async (req, res) => {
  const { title, description } = req.body;

  await db.query(
    "INSERT INTO items (user_id,title,description) VALUES (?,?,?)",
    [req.user.id, title, description]
  );

  res.json({ msg: "Item created" });
};

// READ
exports.getItems = async (req, res) => {
  const [items] = await db.query(
    "SELECT * FROM items WHERE user_id=?",
    [req.user.id]
  );

  res.json(items);
};

// UPDATE
exports.updateItem = async (req, res) => {
  const { title, description } = req.body;

  await db.query(
    "UPDATE items SET title=?,description=? WHERE id=?",
    [title, description, req.params.id]
  );

  res.json({ msg: "Updated" });
};

// DELETE
exports.deleteItem = async (req, res) => {
  await db.query(
    "DELETE FROM items WHERE id=?",
    [req.params.id]
  );

  res.json({ msg: "Deleted" });
};