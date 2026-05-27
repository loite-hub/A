import React, { useState, useContext, useEffect } from 'react';
import { TaskContext } from '../TaskContext';

const TaskModal = ({ onClose, editingTask = null }) => {
  const { addTask, updateTask, projects, addProject } = useContext(TaskContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [project, setProject] = useState('工作');
  const [newProject, setNewProject] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || '');
      setDate(editingTask.date);
      setProject(editingTask.project);
    } else {
      setDate(new Date().toISOString().split('T')[0]);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    let finalProject = project;
    if (project === 'new' && newProject.trim()) {
      finalProject = newProject.trim();
      addProject(finalProject);
    }

    const taskData = { title, description, date, project: finalProject };
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h2>{editingTask ? '編輯任務' : '新增任務'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>標題</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required placeholder="輸入任務標題..." />
          </div>
          <div className="form-group">
            <label>描述</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} rows="3" placeholder="選填..." />
          </div>
          <div className="form-group">
            <label>截止日期</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>專案分類</label>
            <select value={project} onChange={e => setProject(e.target.value)}>
              {projects.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
              <option value="new">+ 新增專案</option>
            </select>
          </div>
          {project === 'new' && (
            <div className="form-group">
              <input type="text" placeholder="輸入新專案名稱" value={newProject} onChange={e => setNewProject(e.target.value)} required />
            </div>
          )}
          <div className="form-actions">
            <button type="button" className="secondary" onClick={onClose}>取消</button>
            <button type="submit">儲存</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
