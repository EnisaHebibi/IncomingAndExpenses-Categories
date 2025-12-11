import express from "express";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../models/categoryModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const categories = await getAllCategories();
  res.json(categories);
});

router.post("/", async (req, res) => {
  const { name, type } = req.body;
  const newCategory = await createCategory(name, type);
  res.json(newCategory);
});

router.put("/:id", async (req, res) => {
  const { name, type } = req.body;
  const updated = await updateCategory(req.params.id, name, type);
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await deleteCategory(req.params.id);
  res.json({ message: "Category deleted" });
});

export default router;
