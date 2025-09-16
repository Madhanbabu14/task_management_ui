import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../features/auth/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading, error } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (result.meta.requestStatus === 'fulfilled') navigate('/dashboard');
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #6b73ff, #000dff)',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: 360,
          padding: 30,
          borderRadius: 12,
          background: 'white',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: 20, color: '#1976d2' }}>Welcome Back</h2>

        {error && (
          <p
            style={{
              color: 'red',
              background: '#ffe6e6',
              padding: '8px 12px',
              borderRadius: 5,
              marginBottom: 15,
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{
            padding: 12,
            marginBottom: 15,
            borderRadius: 8,
            border: '1px solid #ccc',
            fontSize: 14,
          }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={{
            padding: 12,
            marginBottom: 20,
            borderRadius: 8,
            border: '1px solid #ccc',
            fontSize: 14,
          }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: 12,
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: 16,
            transition: 'background 0.3s',
          }}
          onMouseEnter={e => (e.target.style.background = '#115293')}
          onMouseLeave={e => (e.target.style.background = '#1976d2')}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p style={{ textAlign: 'center', marginTop: 15, fontSize: 14 }}>
          Don’t have an account?{' '}
          <Link to="/register" style={{ color: '#1976d2', fontWeight: 'bold' }}>
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
