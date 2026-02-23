const db = require("../config/db");

/* ================= GET ALL ================= */
exports.getEmployees = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= CREATE ================= */
exports.createEmployee = async (req, res) => {
  try {
    const { name, dept_id, join_date, email } = req.body;

    const sql = `
      INSERT INTO employees (name, dept_id, join_date, email)
      VALUES (?, ?, ?, ?)
    `;

    const [result] = await db.query(sql, [
      name,
      dept_id,
      join_date,
      email,
    ]);

    res.json({
      message: "Employee added successfully",
      employeeId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= UPDATE ================= */
exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, dept_id } = req.body;

    await db.query(
      `UPDATE employees
       SET name=?, email=?, dept_id=?
       WHERE id=?`,
      [name, email, dept_id, id]
    );

    res.json({ message: "Employee updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= DELETE ================= */
exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query("DELETE FROM employees WHERE id=?", [id]);

    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= GET BY ID ================= */
exports.getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(
      "SELECT * FROM employees WHERE id=?",
      [id]
    );

    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* ================= JOIN API ================= */
exports.getEmployeesWithDepartment = async (req, res) => {
  console.log("JOIN API HIT ✅");

  try {
    const [rows] = await db.query(`
      SELECT 
        e.id,
        e.name,
        e.email,
        d.name AS department
      FROM employees e
      LEFT JOIN departments d
      ON e.dept_id = d.id
    `);

    res.json(rows);
  } catch (err) {
    console.error("JOIN ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};