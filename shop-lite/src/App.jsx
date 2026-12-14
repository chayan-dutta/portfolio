import { useState } from 'react';
import ThemeToggle from './Shared/ThemeToggle';

function App() {

  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(previousTheme => 
      previousTheme === "light" ? "dark" : "light"
    );
  };

  return (
    <>
      <ThemeToggle
        currentTheme = {theme}
        onToggle = {toggleTheme}
      />
    </>
  )
}

export default App
