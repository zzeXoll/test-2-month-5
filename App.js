import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import TaskManager from './components/TaskManager';
import About from './components/About';
import TaskDetail from './components/TaskDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="header">
          <nav>
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Task Manager</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>О приложении</NavLink>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<TaskManager />} />
            <Route path="/about" element={<About />} />
            <Route path="/task/:id" element={<TaskDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
