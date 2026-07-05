import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <NavLink 
        to="/" 
        style={({ isActive }) => ({ marginRight: '15px', fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'red' : 'blue' })}
      >
        Home (Articles)
      </NavLink>
      <NavLink 
        to="/about" 
        style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal', color: isActive ? 'red' : 'blue' })}
      >
        About Us
      </NavLink>
    </nav>
  );
}
