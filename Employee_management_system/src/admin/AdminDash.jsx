import React, { useEffect, useState } from "react";
import * as api from "../api/employeeService";
import { Link } from "react-router-dom";

function AdminDash() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading dashboard...</p>;

  // Calculate metrics
  const totalEmployees = employees.length;
  const totalDepartments = new Set(employees.map((e) => e.department)).size;
  const monthlyPay = employees.reduce((sum, e) => sum + (parseFloat(e.salary) || 0), 0);

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f4f4f4",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        minHeight: "100vh",
      }}>
      <Link to="/employees">
      <button className="btn3">Back to List</button>
      </Link>
      <h2 style={{ marginBottom: "30px" }}>Dashboard Overview</h2>

      <div style={{ display: "flex", gap: "20px", marginBottom: "40px", flexWrap: "wrap" }}>
        <div
          style={{
            fontSize: "18px",
            background: "#009688",
            color: "#fff",
            padding: "20px",
            borderRadius: "8px",
            width: "180px",
            textAlign: "center",
          }}
        >
          <h4>Total Employees</h4>
          <h2>{totalEmployees}</h2>
        </div>

        <div
          style={{
            fontSize: "18px",
            background: "#FFC107",
            color: "#fff",
            padding: "20px",
            borderRadius: "8px",
            width: "180px",
            textAlign: "center",
          }}
        >
          <h4>Total Departments</h4>
          <h2>{totalDepartments}</h2>
        </div>

        <div
          style={{
            fontSize: "18px",
            background: "#F44336",
            color: "#fff",
            padding: "20px",
            borderRadius: "8px",
            width: "180px",
            textAlign: "center",
          }}
        >
          <h4>Monthly Pay</h4>
          <h2>${monthlyPay.toLocaleString()}</h2>
        </div>
      </div>

      {/* Employee Profiles */}
      <h2 style={{ marginBottom: "20px" }}>Employee Profiles</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {employees.map((emp) => (
          <div
            key={emp.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              width: "250px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3>{emp.name}</h3>
            <p><strong>Employee ID:</strong> {emp.empId || emp.id}</p>
            <p><strong>Email:</strong> {emp.email}</p>
            <p><strong>Department:</strong> {emp.department}</p>
            <p><strong>Salary:</strong> ${emp.salary}</p>
            <p><strong>Join Date:</strong> {emp.joinDate}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDash;
