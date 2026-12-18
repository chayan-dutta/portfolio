
import { useState } from 'react';
import Header from './layout/Header/Header';
import './App.css';
import Login from './auth/Login';

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(previousTheme =>
      previousTheme === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <div className={`app ${theme}`}>
      <Header
        currentTheme={theme}
        onToggle={toggleTheme}
      />

      <main className="main-content">
        <h1>Welcome to ShopLite</h1>
        <p>Your simple shopping experience.</p>
      </main>

      <Login />
    </div>
  );
}

export default App;
