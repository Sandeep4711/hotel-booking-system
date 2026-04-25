import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  AppBar, Toolbar, Typography, Button, IconButton, Box, Drawer,
  List, ListItem, ListItemIcon, ListItemText, Avatar, Chip, Divider,
} from '@mui/material';
import {
  Menu as MenuIcon, Hotel, BookOnline, Logout, Login,
  PersonAdd, Home, Close,
} from '@mui/icons-material';

/**
 * Navigation bar component with responsive drawer for mobile.
 * Shows different options based on authentication state.
 */
const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setDrawerOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinkStyle = (path) => ({
    color: isActive(path) ? '#6C63FF' : '#94A3B8',
    fontWeight: isActive(path) ? 700 : 500,
    borderBottom: isActive(path) ? '2px solid #6C63FF' : '2px solid transparent',
    borderRadius: 0,
    px: 2,
    py: 1,
    '&:hover': { color: '#918AFF', backgroundColor: 'transparent' },
    transition: 'all 0.3s ease',
  });

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: 'rgba(10, 14, 26, 0.85)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Toolbar sx={{ maxWidth: 1280, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
          {/* Logo */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex', alignItems: 'center', textDecoration: 'none',
              gap: 1, mr: 4,
            }}
          >
            <Hotel sx={{ color: '#6C63FF', fontSize: 32 }} />
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800, letterSpacing: '-0.5px',
                background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}
            >
              StayEase
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            <Button component={Link} to="/" sx={navLinkStyle('/')}>
              Home
            </Button>
            {isAuthenticated && (
              <Button component={Link} to="/my-bookings" sx={navLinkStyle('/my-bookings')}>
                My Bookings
              </Button>
            )}
          </Box>

          {/* Desktop Auth Buttons */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
            {isAuthenticated ? (
              <>
                <Chip
                  avatar={<Avatar sx={{ bgcolor: '#6C63FF' }}>{user?.name?.[0]}</Avatar>}
                  label={user?.name}
                  sx={{
                    color: '#F1F5F9',
                    border: '1px solid rgba(108,99,255,0.3)',
                    bgcolor: 'rgba(108,99,255,0.1)',
                  }}
                />
                <Button
                  variant="outlined"
                  startIcon={<Logout />}
                  onClick={handleLogout}
                  sx={{
                    borderColor: 'rgba(239,68,68,0.5)',
                    color: '#EF4444',
                    '&:hover': { borderColor: '#EF4444', bgcolor: 'rgba(239,68,68,0.1)' },
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={Link} to="/login" variant="outlined"
                  startIcon={<Login />}
                  sx={{
                    borderColor: 'rgba(108,99,255,0.5)', color: '#6C63FF',
                    '&:hover': { borderColor: '#6C63FF', bgcolor: 'rgba(108,99,255,0.1)' },
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link} to="/register" variant="contained"
                  startIcon={<PersonAdd />}
                  sx={{
                    background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                    '&:hover': { background: 'linear-gradient(135deg, #918AFF, #6C63FF)' },
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            onClick={() => setDrawerOpen(true)}
            sx={{ display: { md: 'none' }, color: '#F1F5F9' }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: { width: 280, bgcolor: '#111827', borderLeft: '1px solid rgba(255,255,255,0.06)' },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" className="gradient-text" fontWeight={700}>
            Menu
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#94A3B8' }}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
        <List>
          <ListItem button component={Link} to="/" onClick={() => setDrawerOpen(false)}>
            <ListItemIcon><Home sx={{ color: '#6C63FF' }} /></ListItemIcon>
            <ListItemText primary="Home" />
          </ListItem>
          {isAuthenticated && (
            <ListItem button component={Link} to="/my-bookings" onClick={() => setDrawerOpen(false)}>
              <ListItemIcon><BookOnline sx={{ color: '#6C63FF' }} /></ListItemIcon>
              <ListItemText primary="My Bookings" />
            </ListItem>
          )}
        </List>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />
        <List>
          {isAuthenticated ? (
            <>
              <ListItem>
                <Chip
                  avatar={<Avatar sx={{ bgcolor: '#6C63FF' }}>{user?.name?.[0]}</Avatar>}
                  label={user?.name}
                  sx={{ color: '#F1F5F9', border: '1px solid rgba(108,99,255,0.3)' }}
                />
              </ListItem>
              <ListItem button onClick={handleLogout}>
                <ListItemIcon><Logout sx={{ color: '#EF4444' }} /></ListItemIcon>
                <ListItemText primary="Logout" sx={{ color: '#EF4444' }} />
              </ListItem>
            </>
          ) : (
            <>
              <ListItem button component={Link} to="/login" onClick={() => setDrawerOpen(false)}>
                <ListItemIcon><Login sx={{ color: '#6C63FF' }} /></ListItemIcon>
                <ListItemText primary="Login" />
              </ListItem>
              <ListItem button component={Link} to="/register" onClick={() => setDrawerOpen(false)}>
                <ListItemIcon><PersonAdd sx={{ color: '#6C63FF' }} /></ListItemIcon>
                <ListItemText primary="Register" />
              </ListItem>
            </>
          )}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
