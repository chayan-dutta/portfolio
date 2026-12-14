
import React from 'react';
import ThemeToggle from '../../shared/ThemeToggle/ThemeToggle';

const Header = ({ currentTheme, onToggle }) => {
  return (
    <header className="header">
      <h2 className="logo">ShopLite</h2>

      <nav className="nav-links">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </nav>

      <ThemeToggle
        theme={currentTheme}
        onToggle={onToggle}
      />
    </header>
  );
};

export default Header;
