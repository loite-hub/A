import React, { useContext, useState } from 'react';
import { TaskContext } from '../TaskContext';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const AllTasks = ({ searchQuery }) => {
  const { tasks } = useContext(TaskContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>所有任務</h2>
        <button onClick={() => openModal()}>+ 新增任務</button>
      </div>
      
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p style={{ color: 'var(--text-muted)' }}>目前沒有任何任務...</p>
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

export default AllTasks;
