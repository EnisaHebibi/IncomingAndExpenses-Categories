import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "expensess-categories",
  password: "mmks123",
  port: 5432,
});
