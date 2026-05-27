import React from 'react';

const Sidebar = ({ currentView, setCurrentView }) => {
  return (
    <div className="sidebar">
      <div className="logo">Task Y2K</div>
      <nav>
        <div 
          className={`nav-item ${currentView === 'all' ? 'active' : ''}`}
          onClick={() => setCurrentView('all')}
        >
          所有任務
        </div>
        <div 
          className={`nav-item ${currentView === 'projects' ? 'active' : ''}`}
          onClick={() => setCurrentView('projects')}
        >
          專案分類
        </div>
        <div 
          className={`nav-item ${currentView === 'calendar' ? 'active' : ''}`}
          onClick={() => setCurrentView('calendar')}
        >
          行事曆視圖
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
