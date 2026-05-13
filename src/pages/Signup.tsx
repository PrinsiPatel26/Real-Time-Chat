import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
export function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      await signup(username, email, password);
      navigate('/chat');
    } catch (err) {
      setError('Failed to sign up');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-4">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
            style={{
              width: '56px',
              height: '56px',
              backgroundColor: '#4F46E5',
              color: 'white'
            }}>
            
            <MessageCircle size={28} />
          </div>
          <h1
            className="fw-bold mb-1"
            style={{
              fontSize: '1.5rem'
            }}>
            
            Create Account
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: '0.9rem'
            }}>
            
            Sign up to start chatting
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Your name" />
          
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com" />
          
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password" />
          

          {error &&
          <div
            className="alert alert-danger py-2"
            style={{
              fontSize: '0.85rem'
            }}>
            
              {error}
            </div>
          }

          <Button type="submit" fullWidth disabled={loading} className="mt-2">
            {loading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>

        <p
          className="text-center text-muted mt-4 mb-0"
          style={{
            fontSize: '0.9rem'
          }}>
          
          Already have an account?{' '}
          <Link
            to="/login"
            style={{
              color: '#4F46E5',
              textDecoration: 'none',
              fontWeight: 500
            }}>
            
            Log in
          </Link>
        </p>
      </div>
    </div>);

}