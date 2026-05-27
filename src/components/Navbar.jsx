import React from 'react';

const Navbar = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="navbar">
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="搜尋任務..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <div>
        <span style={{ color: 'var(--accent-pink)', fontWeight: 'bold', textShadow: 'var(--neon-glow)' }}>User_Alpha_01</span>
      </div>
    </div>
  );
};

export default Navbar;
