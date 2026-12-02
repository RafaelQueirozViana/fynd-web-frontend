import React from 'react';
import "./header.css";
import Button from '../Button/Button';

export default function Header() {
  const handleLogout = () => {
    sessionStorage.removeItem("isLogged");
    window.location.href = "/login";
  };
  
  return (
    
    <header>
      <div className="header-container">
        <img src="./src/assets/images/fynd-logo.png" />

        {window.location.pathname.includes('/admin') ? <Button onClick={handleLogout} text="Sair da conta" subclass="logout-btn" /> : null}
      </div>
    </header>
  )
}
