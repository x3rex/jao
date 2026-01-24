import { useState, useEffect } from 'react';
import { ComingSoon } from './components/ComingSoon';
import { MoonIcon, SunIcon } from './components/Icons';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Apply theme to document
    if (darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div>
      {/* Dark Mode Toggle - Top Right */}
      <button
        onClick={toggleDarkMode}
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          padding: '12px',
          borderRadius: '12px',
          background: 'var(--color-surface)',
          transition: 'all 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          boxShadow: '0 4px 12px rgba(60, 110, 113, 0.15)',
          cursor: 'pointer',
          border: '1px solid var(--color-border)'
        }}
        title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {darkMode ? <SunIcon size={20} /> : <MoonIcon size={20} />}
      </button>

      <ComingSoon />
    </div>
  );
}

export default App;
