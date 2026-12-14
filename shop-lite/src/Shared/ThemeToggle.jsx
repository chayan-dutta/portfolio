import { useState } from 'react';

const ThemeToggle = () => {

  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(
      theme === "light" ? "dark" : "light"
    );
  };

  return (
    <>
      <p>Current Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </>
  );
};

export default ThemeToggle;
