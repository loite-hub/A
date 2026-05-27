import React, { useContext, useState, useMemo } from 'react';
import { TaskContext } from '../TaskContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const Projects = ({ searchQuery }) => {
  const { tasks, projects } = useContext(TaskContext);
  const [activeProject, setActiveProject] = useState(projects[0] || '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => 
      task.project === activeProject &&
      (task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [tasks, activeProject, searchQuery]);

  const openModal = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div>
      <h2>專案分類</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
        {projects.map(p => (
          <button 
            key={p} 
            className={activeProject === p ? '' : 'secondary'} 
            onClick={() => setActiveProject(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3>{activeProject} 任務</h3>
        <button onClick={() => openModal()}>+ 在此專案新增</button>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>此專案沒有符合的任務...</p>
        ) : (
          filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={openModal} />
          ))
        )}
      </div>

      {isModalOpen && <TaskModal onClose={closeModal} editingTask={editingTask} />}
    </div>
  );
};

export default Projects;
