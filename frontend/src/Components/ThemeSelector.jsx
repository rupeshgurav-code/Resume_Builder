import React from 'react';

const ThemeSelector = ({ theme, setTheme }) => {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <label>Choose Theme: </label>
      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  );
};

export default ThemeSelector;