import React, { useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import Login from './admin/Login';
import Dashboard from './admin/AdminDash';
import EmployeeDashboard from './employee/EmpDashboard';
import EmpProfile from './employee/EmpProfile';
import EmpLogin from './employee/EmpLogin';

function App() {
  const [employee, setEmployee] = useState(null);
  const handleEmployeeLogin = (empData) => {
    console.log("Employee logged in:", empData);
    setEmployee(empData);
  };
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<EmployeeList />} />
          <Route path="/employees/add" element={<EmployeeForm />} />
          <Route path="/employees/edit/:id" element={<EmployeeForm />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/employee/dashboard" element={<EmployeeDashboard employee={employee} />} />
          <Route path="/admin/login" element={<Login />} />
          <Route path="/employee/login" element={<EmpLogin onLogin={handleEmployeeLogin} />} />
          <Route path="/employee/profile" element={<EmpProfile employee={employee} />} />
        </Routes>
      </div>
    </div>
  );
}
export default App;
