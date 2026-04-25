import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/hotelService';
import {
  Container, Box, Typography, TextField, Button, Alert, Paper, InputAdornment, IconButton,
} from '@mui/material';
import { Email, Lock, Person, Visibility, VisibilityOff, PersonAdd } from '@mui/icons-material';

/**
 * Registration Page - Allows new users to create an account.
 * On success, auto-logs in the user and redirects to home.
 */
const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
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
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await authService.register(formData);
      login(res.data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="animated-bg" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
      <Container maxWidth="sm">
        <Paper elevation={0} className="glass fade-in" sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 64, height: 64, borderRadius: '50%', mx: 'auto', mb: 2,
                background: 'linear-gradient(135deg, #FF6B9D, #6C63FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <PersonAdd sx={{ fontSize: 32, color: '#fff' }} />
            </Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Create Account
            </Typography>
            <Typography color="text.secondary">
              Join StayEase and start booking
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth name="name" label="Full Name" value={formData.name}
              onChange={handleChange} required sx={{ mb: 3 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Person sx={{ color: '#FF6B9D' }} /></InputAdornment>,
              }}
            />
            <TextField
              fullWidth name="email" label="Email Address" type="email"
              value={formData.email} onChange={handleChange} required sx={{ mb: 3 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Email sx={{ color: '#FF6B9D' }} /></InputAdornment>,
              }}
            />
            <TextField
              fullWidth name="password" label="Password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password} onChange={handleChange} required
              helperText="Minimum 6 characters" sx={{ mb: 4 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><Lock sx={{ color: '#FF6B9D' }} /></InputAdornment>,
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
              type="submit" fullWidth variant="contained" size="large" disabled={loading}
              sx={{
                py: 1.5, fontWeight: 700, fontSize: '1.1rem',
                background: 'linear-gradient(135deg, #FF6B9D, #6C63FF)',
                '&:hover': { background: 'linear-gradient(135deg, #FF8FB5, #918AFF)' },
                '&:disabled': { background: '#374151' },
              }}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <Typography sx={{ textAlign: 'center', mt: 3, color: '#94A3B8' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#6C63FF', textDecoration: 'none', fontWeight: 600 }}>
              Sign in
            </Link>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegisterPage;
