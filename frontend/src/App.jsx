import { BrowserRouter as Router, Routes, Route } from "react-router";
import Categories from "./pages/Categories";
import React from "react";

const APP = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Categories />} />
      </Routes>
    </Router>
  );
};

export default APP;
