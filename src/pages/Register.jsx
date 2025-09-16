import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../features/auth/authSlice';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { loading, error } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    const result = await dispatch(registerUser({ name, email, password }));
    if (result.meta.requestStatus === 'fulfilled') navigate('/dashboard');
  };

  return (
    <div style={{ display:'flex', height:'100vh', alignItems:'center', justifyContent:'center' }}>
      <form onSubmit={handleSubmit} style={{ width:360, padding:20, border:'1px solid #ddd', borderRadius:8 }}>
        <h2 style={{textAlign:'center'}}>Register</h2>
        {error && <p style={{color:'red'}}>{error}</p>}
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required style={{width:'100%', marginBottom:8, padding:8}} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{width:'100%', marginBottom:8, padding:8}} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required style={{width:'100%', marginBottom:8, padding:8}} />
        <button type="submit" disabled={loading} style={{width:'100%', padding:10}}>{loading? 'Registering...' : 'Register'}</button>
        <p style={{textAlign:'center', marginTop:10}}>Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
