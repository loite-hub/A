import React, { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('y2k_tasks');
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      { id: '1', title: '完成 Y2K 任務管理系統設計', description: '包含 Sidebar, Navbar, 主內容區', date: new Date().toISOString().split('T')[0], project: '工作', completed: false }
    ];
  });

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('y2k_projects');
    if (saved) return JSON.parse(saved);
    return ['工作', '個人', '學習'];
  });

  useEffect(() => {
    localStorage.setItem('y2k_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('y2k_projects', JSON.stringify(projects));
  }, [projects]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now().toString(), completed: false }]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, ...updatedTask } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const addProject = (project) => {
    if (!projects.includes(project)) {
      setProjects([...projects, project]);
    }
  };

  return (
    <TaskContext.Provider value={{
      tasks, projects, addTask, updateTask, deleteTask, toggleComplete, addProject
    }}>
      {children}
    </TaskContext.Provider>
  );
};
