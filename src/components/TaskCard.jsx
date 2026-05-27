import React, { useContext } from 'react';
import { TaskContext } from '../TaskContext';

const TaskCard = ({ task, onEdit }) => {
  const { toggleComplete, deleteTask } = useContext(TaskContext);

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-title">{task.title}</div>
        <div className="task-meta">
          <span>{task.date}</span>
          <span className="tag">{task.project}</span>
        </div>
      </div>
      <div className="task-actions">
        <button className="secondary" onClick={() => toggleComplete(task.id)}>
          {task.completed ? '復原' : '完成'}
        </button>
        <button onClick={() => onEdit(task)}>編輯</button>
        <button className="danger" onClick={() => deleteTask(task.id)}>刪除</button>
      </div>
    </div>
  );
};

export default TaskCard;
