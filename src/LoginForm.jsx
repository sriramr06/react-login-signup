import React, { useState } from 'react';

const LoginForm = ({ onSwitchToRegister, showPopup }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleRegisterClick = (e) => {
    e.preventDefault();
    onSwitchToRegister();
  };

  const isValidEmail = (email) => {
    const regex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    return regex.test(email);
  };

  const isValidPassword = (password) => {
    return password.length >= 8;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isValidPassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      showPopup('Login successful!', 'success');
      // Reset form
      setFormData({
        email: '',
        password: '',
      });
    }
  };

  const handleGoogleLogin = (e) => {
    e.preventDefault();
    showPopup('Google login functionality would be implemented here!', 'info');
  };

  return (
    <div className="main-container">
      <div className="greet-panel">
        <h2>Welcome Back!</h2>
        <p>To stay connected, please login with your account.</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="login-form">
            <h2>Login</h2>

            <div className={`input-box ${errors.email ? 'error' : ''}`}>
              <input
                type="email"
                placeholder=" "
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="email">Email</label>
              {errors.email && (
                <span className="error-message">{errors.email}</span>
              )}
            </div>

            <div
              className={`input-box password-field ${
                errors.password ? 'error' : ''
              }`}
            >
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder=" "
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
              />
              <label htmlFor="password">Password</label>
              <span className="password-toggle" onClick={togglePassword}>
                <i className={`bx ${showPassword ? 'bx-hide' : 'bx-show'}`}></i>
              </span>
              {errors.password && (
                <span className="error-message">{errors.password}</span>
              )}
            </div>

            <div className="remember-forgot">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#forgot">Forgot Password?</a>
            </div>

            <button type="submit" className="btn">
              Login
            </button>

            <div className="login-register">
              <p>or continue with</p>
              <button
                type="button"
                className="btn btn-google"
                onClick={handleGoogleLogin}
              >
                Google
              </button>
              <br />
              <p>
                Don't have an account?{' '}
                <a
                  href="#register"
                  className="register-link"
                  onClick={handleRegisterClick}
                >
                  Register
                </a>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
