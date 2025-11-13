import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <div className="navbar">
      <div>Employee Management System</div>
      <div>
        <Link to="/">Home</Link>
        <Link to="/employee/login">Login</Link>
        <Link to="/admin/login">Admin</Link>
      </div>
    </div>
  );
}

export default Navbar;
