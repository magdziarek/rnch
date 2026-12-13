import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import ConfigureTask from "./pages/ConfigureTask.jsx";
import EditTask from "./pages/EditTask.jsx";
import Calendar from "./pages/Calendar.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks/new" element={<ConfigureTask />} />
        <Route path="/tasks/:id" element={<EditTask />} />
        <Route path="/calendar" element={<Calendar />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
