import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TaskManager from './pages/TaskManager';
import About from './pages/About';
import PageOpen from './pages/PageOpen';
import Change from './pages/Change';
import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Купить хлеб", description: "купить белый хлеб 2 штуки...", priority: "high" },
    { id: 2, title: "Выполнить дз", description: "выполнить домашнее задание...", priority: "normal" }
  ]);

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <BrowserRouter>
      <header className="header">
        <Link to="/">Task Manager</Link>
        <Link to="/about">О приложении</Link>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <TaskManager
              tasks={tasks}
              setTasks={setTasks}
              deleteTask={deleteTask}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/open/:id" element={<PageOpen tasks={tasks} />} />
        <Route
          path="/edit/:id"
          element={
            <Change
              tasks={tasks}
              updateTask={updateTask}
              deleteTask={deleteTask}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}