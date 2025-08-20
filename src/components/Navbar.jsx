import React, { useState } from 'react';
import EmailChoice from './EmailChoice';

const navigation = [
  { name: 'Home', href: '#' },
  { name: 'Services', href: '#trust' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        {/* Logo */}
        <div>
          <a href="#" className="logo">
            <span className="logo-main">SKillMatch</span>
            <span className="logo-sub">Agency</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <div className="nav-links">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.target}
              rel={item.rel}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="nav-buttons">
          <EmailChoice subject="Inquiry from Website">
            <div className="btn btn-primary">
              Get in Touch
            </div>
          </EmailChoice>
        </div>

        {/* Mobile menu button */}
        <button
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>☰</span>
        </button>

        {/* Mobile Navigation */}
        <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.target}
              rel={item.rel}
            >
              {item.name}
            </a>
          ))}
          <EmailChoice subject="Inquiry from Website">
            <div className="btn btn-primary">
              Get in Touch
            </div>
          </EmailChoice>
        </div>
      </div>
    </nav>
  );
}
