import React from "react";
function EmpProfile({ employee }) {
  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Employee Profile</h2>
      <p><strong>Name:</strong> {employee.name}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <p><strong>Department:</strong> {employee.department}</p>
      <p><strong>Salary:</strong> {employee.salary}</p>
      <p><strong>Join Date:</strong> {employee.joinDate}</p>
    </div>
  );
}
export default EmpProfile;