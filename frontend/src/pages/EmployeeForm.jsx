import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as api from '../api/employeeService';

function EmployeeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    department: '',
    salary: '',
    joinDate: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (id) {
      api.getEmployeeById(id).then(data => setEmployee(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.updateEmployee(id, employee);
        setMessage('Employee updated successfully!');
      } else {
        await api.createEmployee(employee);
        setMessage('Employee added successfully!');
      }

      setTimeout(() => {
        setMessage('');
        navigate('/employees');
      }, 1500);

    } catch (error) {
      console.error(error);
      setMessage('Something went wrong.');
    }
  };

  return (
    <div className='form-container'>
      <h1>{id ? 'Edit Employee' : 'Add Employee'}</h1>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={employee.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employee.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employee.department}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="salary"
          placeholder="Salary"
          value={employee.salary}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="joinDate"
          value={employee.joinDate}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={employee.password}
          onChange={handleChange}
          required
        />
        <br /><br />
        <button type="submit" className='btn'>{id ? 'Update' : 'Add'}</button>
        &nbsp;&nbsp;
        <button
          type="button" className='btn'
          onClick={() => navigate('/employees')}
          style={{ backgroundColor: 'red', marginLeft: '10px' }}
        >Cancel</button>
      </form>
    </div>
  );
}

export default EmployeeForm;
