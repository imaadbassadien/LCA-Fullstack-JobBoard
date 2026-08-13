import pool from "../config/db.js";

export async function getAll() {
  const [rows] = await pool.query(
    "SELECT * FROM jobs ORDER BY created_at DESC",
  );
  return rows;
}

export async function getById(id) {
  const [rows] = await pool.query("SELECT * FROM jobs WHERE id = ?", [id]);
  return rows[0] || null;
}

export async function create({ title, company, location, description }) {
  const [result] = await pool.query(
    "INSERT INTO jobs (title, company, location, description) VALUES (?, ?, ?, ?)",
    [title, company, location, description],
  );
  return getById(result.insertId);
}

export async function update(id, { title, company, location, description }) {
  await pool.query(
    "UPDATE jobs SET title = ?, company = ?, location = ?, description = ? WHERE id = ?",
    [title, company, location, description, id],
  );
  return getById(id);
}

export async function remove(id) {
  const [result] = await pool.query("DELETE FROM jobs WHERE id = ?", [id]);
  return result.affectedRows > 0;
}
