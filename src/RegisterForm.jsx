/* RegisterForm.jsx*/

import React, { useState } from 'react';
import './AuthForms.css';

const RegisterForm = ({ onSwitchToLogin }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    dob: '',
    plan: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPassword = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration data:', formData);
  };

  const handleClear = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      mobile: '',
      dob: '',
      plan: '',
      password: '',
      confirmPassword: '',
      agreeTerms: false,
    });
  };

  const handleLoginClick = (e) => {
    e.preventDefault();
    onSwitchToLogin();
  };

  return (
    <div className="main-container">
      <div className="greet-panel">
        <h2>Create Account!</h2>
        <p>Join us today and unlock exclusive features.</p>
      </div>

      <div className="form-container register-form-container">
        <form onSubmit={handleSubmit}>
          <div className="login-form register-form">
            <h2>Register</h2>

            <div className="form-row">
              <div className="input-box">
                <input
                  type="text"
                  placeholder=" "
                  required
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <label>First Name</label>
              </div>

              <div className="input-box">
                <input
                  type="text"
                  placeholder=" "
                  required
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
                <label>Last Name</label>
              </div>
            </div>

            <div className="input-box">
              <input
                type="email"
                placeholder=" "
                required
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
              <label>Email</label>
            </div>

            <div className="input-box">
              <input
                type="tel"
                placeholder=" "
                required
                name="mobile"
                value={formData.mobile}
                onChange={handleInputChange}
              />
              <label>Mobile Number</label>
            </div>

            <div className="input-box">
              <input
                type="date"
                placeholder=" "
                required
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
              />
              <label>Date of Birth</label>
            </div>

            <div className="input-box">
              <select
                className="plan-select"
                required
                name="plan"
                value={formData.plan}
                onChange={handleInputChange}
              >
                <option value=""></option>
                <option value="basic">Basic</option>
                <option value="premium">Premium</option>
                <option value="elite">Elite</option>
                <option value="family">Family</option>
              </select>
              <label>Choose Plan</label>
            </div>

            <div className="input-box password-field">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder=" "
                required
                name="password"
                value={formData.password}
                onChange={handleInputChange}
              />
              <label>Password</label>
              <span className="password-toggle" onClick={togglePassword}>
                <i className={`bx ${showPassword ? 'bx-hide' : 'bx-show'}`}></i>
              </span>
            </div>

            <div className="input-box password-field">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder=" "
                required
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
              />
              <label>Confirm Password</label>
              <span className="password-toggle" onClick={toggleConfirmPassword}>
                <i
                  className={`bx ${
                    showConfirmPassword ? 'bx-hide' : 'bx-show'
                  }`}
                ></i>
              </span>
            </div>

            <div className="remember-forgot terms">
              <label>
                <input
                  type="checkbox"
                  required
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleInputChange}
                />
                I agree to the terms & conditions
              </label>
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn">
                Sign Up
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClear}
              >
                Clear
              </button>
            </div>

            <div className="login-register">
              <p>
                Already have an account?{' '}
                <a
                  href="#login"
                  className="register-link"
                  onClick={handleLoginClick}
                >
                  Login
                </a>
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;
