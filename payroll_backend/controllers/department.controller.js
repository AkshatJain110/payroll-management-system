const db = require('../config/db');

// GET ALL
exports.getDepartments = async (req, res) => {
  const [rows] = await db.query("SELECT * FROM departments");
  res.json(rows);
};

// CREATE
exports.createDepartment = async (req, res) => {
  const { name } = req.body;

  const [result] = await db.query(
    "INSERT INTO departments (name) VALUES (?)",
    [name]
  );

  res.json({
    message: "Department created",
    id: result.insertId
  });
};

// UPDATE
exports.updateDepartment = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  await db.query(
    "UPDATE departments SET name=? WHERE id=?",
    [name, id]
  );

  res.json({ message: "Department updated" });
};

// DELETE
exports.deleteDepartment = async (req, res) => {
  const { id } = req.params;

  await db.query(
    "DELETE FROM departments WHERE id=?",
    [id]
  );

  res.json({ message: "Department deleted" });
};