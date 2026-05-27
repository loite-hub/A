import React, { useContext, useMemo, useState } from 'react';
import { TaskContext } from '../TaskContext';
import TaskModal from '../components/TaskModal';

const CalendarView = ({ searchQuery }) => {
  const { tasks } = useContext(TaskContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const openModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  // 簡易日曆生成邏輯 (當月)
  const today = new Date();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const currentMonth = today.toISOString().slice(0, 7); // YYYY-MM
  
  const calendarDays = useMemo(() => {
    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${currentMonth}-${i.toString().padStart(2, '0')}`;
      const dayTasks = tasks.filter(t => t.date === dateStr && t.title.toLowerCase().includes(searchQuery.toLowerCase()));
      days.push({
        day: i,
        date: dateStr,
        tasks: dayTasks
      });
    }
    return days;
  }, [tasks, currentMonth, daysInMonth, searchQuery]);

  return (
    <div>
      <h2>行事曆視圖 ({currentMonth})</h2>
      
      <div className="calendar-grid">
        {calendarDays.map((d, index) => (
          <div key={index} className="calendar-day">
            <div className="calendar-day-header">{d.day}</div>
            {d.tasks.map(task => (
              <div 
                key={task.id} 
                className="calendar-task"
                onClick={() => openModal(task)}
                style={{ cursor: 'pointer', opacity: task.completed ? 0.5 : 1, textDecoration: task.completed ? 'line-through' : 'none' }}
              >
                {task.title}
              </div>
            ))}
          </div>
        ))}
      </div>

      {isModalOpen && <TaskModal onClose={closeModal} editingTask={editingTask} />}
    </div>
  );
};

export default CalendarView;
