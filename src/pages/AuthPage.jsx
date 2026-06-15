import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'Customer' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isLogin) {
        const res = await axios.post('http://localhost:5000/api/login', { email: formData.email, password: formData.password });
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', res.data.role);
        localStorage.setItem('userName', res.data.name);

        // Dynamic Redirection based on role backend sent back
        if (res.data.role === 'Admin') navigate('/admin');
        else if (res.data.role === 'Staff') navigate('/staff');
        else navigate('/customer');
      } else {
        await axios.post('http://localhost:5000/api/register', formData);
        alert('Registration successful! Please login.');
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>{isLogin ? 'Login Portal' : 'Create Account'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input type="text" placeholder="Full Name" required style={inputStyle} onChange={e => setFormData({...formData, name: e.target.value})} />
            <select style={inputStyle} onChange={e => setFormData({...formData, role: e.target.value})}>
              <option value="Customer">Register as Customer</option>
              <option value="Admin">Register as Admin</option>
            </select>
          </>
        )}
        <input type="email" placeholder="Email" required style={inputStyle} onChange={e => setFormData({...formData, email: e.target.value})} />
        <input type="password" placeholder="Password" required style={inputStyle} onChange={e => setFormData({...formData, password: e.target.value})} />
        <button type="submit" style={{ ...inputStyle, background: '#007bff', color: '#fff', cursor: 'pointer' }}>{isLogin ? 'Login' : 'Register'}</button>
      </form>
      <p style={{ textAlign: 'center', cursor: 'pointer', color: '#007bff' }} onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Login'}
      </p>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '10px', margin: '10px 0', boxSizing: 'border-box' };