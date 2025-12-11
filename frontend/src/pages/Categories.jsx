import { useEffect, useState } from "react";
import React from "react";

const API_URL = "http://localhost:5000/api/categories";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("expense");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(API_URL);
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, type }),
    });
    setName("");
    setType("expense");
    const res = await fetch(API_URL);
    const data = await res.json();
    setCategories(data);
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const res = await fetch(API_URL);
    const data = await res.json();
    setCategories(data);
  };

  // Assign color classes based on category type
  const typeColors = {
    expense: "bg-red-100 text-red-700",
    income: "bg-green-100 text-green-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-6">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          Categories
        </h1>

        {/* Add Category Form */}
        <form onSubmit={handleAdd} className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Category name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <button
            type="submit"
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add
          </button>
        </form>

        {/* Categories List */}
        <div className="grid gap-4">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`flex justify-between items-center p-4 rounded-lg shadow-md hover:shadow-lg transition ${
                typeColors[cat.type]
              }`}
            >
              <span className="font-semibold">{cat.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">
                  {cat.type.toUpperCase()}
                </span>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="text-gray-600 hover:text-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <p className="text-gray-400 text-center mt-4">No categories yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
