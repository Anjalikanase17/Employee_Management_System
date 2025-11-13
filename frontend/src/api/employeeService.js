import axios from 'axios';

const API_URL = 'http://localhost:8080/api/employees';

// Get all employees
export const getEmployees = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

// Get employee by ID
export const getEmployeeById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};

// Create employee
export const createEmployee = async (employee) => {
  const res = await axios.post(API_URL, employee);
  return res.data;
};

// Update employee
export const updateEmployee = async (id, employee) => {
  const res = await axios.put(`${API_URL}/${id}`, employee);
  return res.data;
};

// Delete employee
export const deleteEmployee = async (id) => {
  const res = await axios.delete(`${API_URL}/${id}`);
  return res.data;
};

// Get employee by email (for dashboard)
export const getEmployeeByEmail = async (email) => {
  const res = await axios.get('http://localhost:8080/api/employees/email', {
    params: { email }
  });
  return res.data;
};

