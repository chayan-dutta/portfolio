
import { useState } from 'react';
import ThemeToggle from './Shared/ThemeToggle/ThemeToggle';
import './App.css';

function App() {

  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(previousTheme =>
      previousTheme === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <div className={`app ${theme}`}>

      <ThemeToggle
        theme={theme}
        onToggle={toggleTheme}
      />

      <main className="main-content">
        <h1>Welcome to ShopLite</h1>
        <p>Your simple shopping experience.</p>
      </main>

    </div>
  );
}

export default App;
