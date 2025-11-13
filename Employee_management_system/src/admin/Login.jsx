import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Role-based login
    if (email === "Admin@gmail.com" && password === "1234") {
      // Redirect admin to dashboard or employee list
      navigate("/employees"); // You can also navigate to "/employees" if you want
    } else if (email === "emp1@gmail.com" && password === "5678") {
      navigate("/employee/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <h2 className="title">Admin Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter email"
            className="input-box"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter password"
            className="input-box"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
          <button
            type="submit" className="btn3">Login</button>
      </form>
    </div>
  );
}
export default Login;