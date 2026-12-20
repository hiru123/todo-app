import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await API.post('/auth/signup', { username, email, password });
      login(res.data.user, res.data.token);
      navigate('/tasks');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
   <div className="auth-container">
  <h2>Sign Up</h2>
  {error && <p className="error-text">{error}</p>}
  <form onSubmit={handleSubmit}>
    <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
    <button type="submit">Sign Up</button>
  </form>
  <p>Already have an account? <a href="/login">Log in</a></p>
</div>
  );
}

export default Signup;