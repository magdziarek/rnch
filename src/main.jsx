import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import AddProject from './pages/AddProject.jsx';
import Project from './pages/Project.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/new" element={<AddProject />} />
        <Route path="/projects/:id" element={<Project />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
