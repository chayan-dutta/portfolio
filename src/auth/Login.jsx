
import { useState } from "react";
import "./Login.css";
import { loginUser } from "../services/authService";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  
  const validateUsername = () => {
    if (!username.trim()) {
      setErrors((prev) => ({
        ...prev,
        username: "Username is required",
      }));
      return false;
    }

    setErrors((prev) => ({
      ...prev,
      username: "",
    }));

    return true;
  };

  const validatePassword = () => {
    if (!password.trim()) {
      setErrors((prev) => ({
        ...prev,
        password: "Password is required",
      }));
      return false;
    }

    if (password.length < 6) {
      setErrors((prev) => ({
        ...prev,
        password: "Password must be at least 6 characters",
      }));
      return false;
    }

    setErrors((prev) => ({
      ...prev,
      password: "",
    }));

    return true;
  };

  const handleSubmit = async  (e) => {
    e.preventDefault(); // prevents page reload on submit

    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();

    if (isUsernameValid && isPasswordValid) {
      
      try {
        var response = await loginUser({username, password});
        console.log(response);
      } catch (error) {
        console.log("Login failed:", error.response?.data);
      }
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <h2>Login</h2>

        <div className="form-group">
          <label htmlFor="username">Username</label>

          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setErrors((prev) => ({ ...prev, username: "" }));
            }}
            onBlur={validateUsername}
          />

          {errors.username && (
            <span className="error-message">{errors.username}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>

          <div className="password-input-wrapper">
            <input
              id="password"
              type={showPass ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: "" }));
              }}
            />

            <button
              type="button"
              onClick={() => setShowPass((prev) => !prev)}
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
