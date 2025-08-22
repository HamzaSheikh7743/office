import React from 'react';
import { Link } from 'react-router-dom';

function Header({ title }) {
  return (
    <header className="bg-green-500 p-6 text-center rounded-b-lg shadow-md">
      <h1 className="text-white text-3xl font-bold mb-4">{title}</h1>
      <nav className="flex justify-center gap-6">
        <Link to="/" className="text-white hover:underline">Home</Link>
        <Link to="/button" className="text-white hover:underline">Button Page</Link>
      </nav>
    </header>
  );
}

export default Header;
