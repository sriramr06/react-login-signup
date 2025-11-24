import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <a className="header-brand" href="#">
          FLIXORA
        </a>
        <nav className="header-nav">
          <a className="nav-link" href="#">
            Home
          </a>
          <a className="nav-link" href="#">
            About
          </a>
          <a className="nav-link" href="#">
            Service
          </a>
          <a className="nav-link" href="#">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;