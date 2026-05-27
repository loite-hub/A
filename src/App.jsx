import React, { useState } from 'react';
import { TaskProvider } from './TaskContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import AllTasks from './views/AllTasks';
import Projects from './views/Projects';
import CalendarView from './views/Calendar';

function App() {
  const [currentView, setCurrentView] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const renderView = () => {
    switch (currentView) {
      case 'all': return <AllTasks searchQuery={searchQuery} />;
      case 'projects': return <Projects searchQuery={searchQuery} />;
      case 'calendar': return <CalendarView searchQuery={searchQuery} />;
      default: return <AllTasks searchQuery={searchQuery} />;
    }
  };

  return (
    <TaskProvider>
      <div className="app-container">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        <div className="main-wrapper">
          <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <div className="content-area">
            {renderView()}
          </div>
        </div>
      </div>
    </TaskProvider>
  );
}

export default App;
