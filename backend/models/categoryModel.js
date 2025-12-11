import { pool } from "../db.js";

export const getAllCategories = async () => {
  const res = await pool.query("SELECT * FROM categories ORDER BY id ASC");
  return res.rows;
};

export const createCategory = async (name, type) => {
  const res = await pool.query(
    "INSERT INTO categories (name, type) VALUES ($1, $2) RETURNING *",
    [name, type]
  );
  return res.rows[0];
};

export const updateCategory = async (id, name, type) => {
  const res = await pool.query(
    "UPDATE categories SET name=$1, type=$2 WHERE id=$3 RETURNING *",
    [name, type, id]
  );
  return res.rows[0];
};

export const deleteCategory = async (id) => {
  await pool.query("DELETE FROM categories WHERE id=$1", [id]);
};
