import React from "react";
import "../App.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* Dark Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="home-content">
        <h1>Welcome to Employee Management System</h1>
        <p>
          Manage employees, departments and View Profile with our
          modern Employee Management System.
        </p>
        <Link to="employee/login">
          <button className='cta-btn'>Get Started</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
