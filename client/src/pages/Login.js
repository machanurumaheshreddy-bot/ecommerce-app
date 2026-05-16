import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    const url = isRegister
      ? 'http://localhost:5000/register'
      : 'http://localhost:5000/login';

    const body = isRegister
      ? { name, email, password }
      : { email, password };

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await res.json();

    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', data.name);
      setMessage('Login successful! Welcome ' + data.name);
      navigate('/');
    } else {
      setMessage(data.message || data.error);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>{isRegister ? 'Register' : 'Login'}</h1>

      {isRegister && (
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '4px', border: '1px solid #ddd' }}
      />

      <button
        onClick={handleSubmit}
        style={{ width: '100%', padding: '10px', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '10px' }}>
        {isRegister ? 'Register' : 'Login'}
      </button>

      <p
        onClick={() => setIsRegister(!isRegister)}
        style={{ cursor: 'pointer', color: 'blue', textAlign: 'center' }}>
        {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
      </p>

      {message && <p style={{ color: 'green', textAlign: 'center' }}>{message}</p>}
    </div>
  );
}

export default Login;