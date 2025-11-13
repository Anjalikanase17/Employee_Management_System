import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as api from "../api/employeeService";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await api.deleteEmployee(id);
        setMessage("Employee deleted successfully!");
        fetchEmployees();
        setTimeout(() => setMessage(""), 2000);
      } catch (error) {
        console.error(error);
        setMessage("Something went wrong.");
      }
    }
  };

  return (
    <div className="table-container">
      <h1>Employee List</h1>
      {message && <p style={{ color: "green" }}>{message}</p>}

      <Link to="/employees/add">
        <button className="btn">Add Employee</button>
      </Link>
      <Link to="/admin/dashboard">
        <button className="btn">Dashboard</button><br /><br />
      </Link>
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Join Date</th>
            <th>Password</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.salary}</td>
                <td>{emp.joinDate}</td>
                <td>{emp.password}</td>
                <td>
                  <Link to={`/employees/edit/${emp.id}`}>
                    <button>Edit</button>
                  </Link>
                  <button onClick={() => deleteEmployee(emp.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No employees found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
