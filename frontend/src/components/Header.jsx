import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">Chill Blog</div>
        <nav className="nav">
          <span className="nav-link active">
            Home
          </span>
          <span className="nav-link">
            About
          </span>
        </nav>
      </div>
    </header>
  );
}

export default Header;
