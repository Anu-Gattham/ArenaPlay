import React from 'react';
import '../Css/SignIn.css';

import { useNavigate } from 'react-router-dom';

function SignIn() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add authentication logic
    // For now, just redirect to homepage on submit
    navigate('/');
  };

  return (
    <div className="signin-container">
      <h2>Sign In to Gaming Tournament Portal</h2>
      <form className="signin-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" required />
        
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" placeholder="Enter your password" required />
        
        <button type="submit" className="signin-button">Sign In</button>
      </form>
    </div>
  );
}

export default SignIn;
