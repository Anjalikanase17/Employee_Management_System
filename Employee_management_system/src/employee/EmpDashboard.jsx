import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../api/employeeService";

export default function EmpDashboard() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = localStorage.getItem("employeeEmail");
    if (!email) {
      navigate("/employee/login");
      return;
    }

    const fetchEmployee = async () => {
      try {
        const data = await api.getEmployeeByEmail(email);
        setEmployee(data);
      } catch (error) {
        console.error("Error fetching employee:", error);
        alert("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("employeeEmail");
    navigate("/employee/login");
  };

  if (loading) return <p>Loading...</p>;
  if (!employee) return <p>No employee data found.</p>;

  return (
    <div className="emp-dashboard">
      <h2>My Profile</h2>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Salary:</strong> {employee.salary}</p>
      <p><strong>Joining Date:</strong> {employee.joinDate}</p>

      <button onClick={handleLogout} className="btn3">Logout</button>
    </div>
  );
}
