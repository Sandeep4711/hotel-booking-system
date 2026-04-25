import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/hotelService';
import {
  Container, Box, Typography, TextField, Button, Alert, Paper, InputAdornment, IconButton,
} from '@mui/material';
import { Email, Lock, Visibility, VisibilityOff, Login } from '@mui/icons-material';

/**
 * Login Page - Allows existing users to authenticate.
 * On success, stores JWT in context/localStorage and redirects to home.
 */
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await authService.login(formData);
      login(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="animated-bg" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          className="glass fade-in"
          sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 64, height: 64, borderRadius: '50%', mx: 'auto', mb: 2,
                background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Login sx={{ fontSize: 32, color: '#fff' }} />
            </Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Welcome Back
            </Typography>
            <Typography color="text.secondary">
              Sign in to continue booking hotels
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth name="email" label="Email Address" type="email"
              value={formData.email} onChange={handleChange} required
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Email sx={{ color: '#6C63FF' }} /></InputAdornment>,
              }}
            />
            <TextField
              fullWidth name="password" label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password} onChange={handleChange} required
              sx={{ mb: 4 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Lock sx={{ color: '#6C63FF' }} /></InputAdornment>,
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: '#94A3B8' }}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit" fullWidth variant="contained" size="large"
              disabled={loading}
              sx={{
                py: 1.5, fontWeight: 700, fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                '&:hover': { background: 'linear-gradient(135deg, #918AFF, #6C63FF)' },
                '&:disabled': { background: '#374151' },
              }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <Typography sx={{ textAlign: 'center', mt: 3, color: '#94A3B8' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#6C63FF', textDecoration: 'none', fontWeight: 600 }}>
              Create one
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
