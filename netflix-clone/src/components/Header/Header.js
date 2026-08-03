import React from 'react';
import './header.css';

function Header() {
  return (
    <div className="header">
      <div className="header__left">
        <img
          className="header__logo"
          src="/netflix-logo/image.png"
          alt="Netflix Logo"
        />
        <ul className="header__navLinks">
          <li className="header__link">Home</li>
          <li className="header__link">TV Shows</li>
          <li className="header__link">Movies</li>
          <li className="header__link">New & Popular</li>
          <li className="header__link">My List</li>
        </ul>
      </div>
      <img
        className="header__avatar"
        src="https://wikimedia.org"
        alt="Netflix Avatar"
      />
    </div>
  );
}

export default Header;
