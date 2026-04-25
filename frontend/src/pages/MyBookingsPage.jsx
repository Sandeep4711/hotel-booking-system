import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingService } from '../services/hotelService';
import { useAuth } from '../context/AuthContext';
import {
  Container, Box, Typography, Card, CardContent, Grid, Button, Chip,
  Divider, Alert, Skeleton, Dialog, DialogTitle, DialogContent,
  DialogActions, DialogContentText,
} from '@mui/material';
import {
  BookOnline, CurrencyRupee, CalendarMonth, Hotel, KingBed,
  Cancel, CheckCircle, LocationOn,
} from '@mui/icons-material';

/**
 * My Bookings Page - Displays all bookings for the logged-in user.
 * Allows cancelling confirmed bookings.
 */
const MyBookingsPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelDialog, setCancelDialog] = useState({ open: false, bookingId: null });
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (user?.userId) fetchBookings();
  }, [user]);

  const fetchBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await bookingService.getUserBookings(user.userId);
      setBookings(res.data);
    } catch {
      setError('Failed to load bookings.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async () => {
    setCancelling(true);
    try {
      await bookingService.cancel(cancelDialog.bookingId);
      setCancelDialog({ open: false, bookingId: null });
      fetchBookings(); // Refresh list
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel booking.');
    } finally {
      setCancelling(false);
    }
  };

  const getStatusConfig = (status) => {
    if (status === 'CONFIRMED') {
      return { color: '#10B981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', icon: <CheckCircle />, label: 'Confirmed' };
    }
    return { color: '#EF4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', icon: <Cancel />, label: 'Cancelled' };
  };

  return (
    <Box sx={{ minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <Box
        sx={{
          py: 6, position: 'relative',
          background: 'linear-gradient(135deg, rgba(108,99,255,0.08) 0%, rgba(255,107,157,0.05) 100%)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 56, height: 56, borderRadius: 3,
                background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <BookOnline sx={{ fontSize: 28, color: '#fff' }} />
            </Box>
            <Box>
              <Typography variant="h4" fontWeight={700}>My Bookings</Typography>
              <Typography color="text.secondary">
                {bookings.length} booking{bookings.length !== 1 ? 's' : ''} found
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        {loading ? (
          <Grid container spacing={3}>
            {[1, 2, 3].map((i) => (
              <Grid item xs={12} key={i}>
                <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 3 }} />
              </Grid>
            ))}
          </Grid>
        ) : bookings.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <BookOnline sx={{ fontSize: 100, color: '#374151', mb: 3 }} />
            <Typography variant="h5" fontWeight={600} gutterBottom>
              No Bookings Yet
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Start exploring hotels and make your first booking!
            </Typography>
            <Button
              variant="contained" onClick={() => navigate('/')}
              sx={{
                px: 4, background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                '&:hover': { background: 'linear-gradient(135deg, #918AFF, #6C63FF)' },
              }}
            >
              Browse Hotels
            </Button>
          </Box>
        ) : (
          <Box className="stagger-children" sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {bookings.map((b) => {
              const statusConfig = getStatusConfig(b.status);
              return (
                <Card
                  key={b.id}
                  className="hover-lift"
                  sx={{
                    borderRadius: 3, bgcolor: '#111827', overflow: 'visible',
                    borderLeft: `4px solid ${statusConfig.color}`,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Grid container spacing={3} alignItems="center">
                      {/* Hotel & Room Info */}
                      <Grid item xs={12} md={4}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <Hotel sx={{ color: '#6C63FF' }} />
                          <Typography variant="h6" fontWeight={700}>{b.hotelName}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                          <LocationOn sx={{ fontSize: 16, color: '#FF6B9D' }} />
                          <Typography variant="body2" color="text.secondary">{b.hotelLocation}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <KingBed sx={{ fontSize: 16, color: '#918AFF' }} />
                          <Typography variant="body2" color="text.secondary">
                            Room {b.roomNumber} • {b.roomType}
                          </Typography>
                        </Box>
                      </Grid>

                      {/* Dates */}
                      <Grid item xs={12} md={3}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <CalendarMonth sx={{ fontSize: 18, color: '#10B981' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">Check-in</Typography>
                            <Typography fontWeight={600} variant="body2">{b.checkInTime}</Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarMonth sx={{ fontSize: 18, color: '#EF4444' }} />
                          <Box>
                            <Typography variant="caption" color="text.secondary">Check-out</Typography>
                            <Typography fontWeight={600} variant="body2">{b.checkOutTime}</Typography>
                          </Box>
                        </Box>
                      </Grid>

                      {/* Amount */}
                      <Grid item xs={12} md={2}>
                        <Typography variant="caption" color="text.secondary">Total Amount</Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <CurrencyRupee sx={{ fontSize: 18, color: '#10B981' }} />
                          <Typography variant="h6" fontWeight={800} sx={{ color: '#10B981' }}>
                            {b.totalAmount?.toLocaleString()}
                          </Typography>
                        </Box>
                      </Grid>

                      {/* Status & Actions */}
                      <Grid item xs={12} md={3} sx={{ textAlign: { md: 'right' } }}>
                        <Chip
                          icon={statusConfig.icon}
                          label={statusConfig.label}
                          sx={{
                            bgcolor: statusConfig.bg, color: statusConfig.color,
                            border: `1px solid ${statusConfig.border}`,
                            '& .MuiChip-icon': { color: statusConfig.color },
                            fontWeight: 600, mb: 1,
                          }}
                        />
                        {b.status === 'CONFIRMED' && (
                          <Box>
                            <Button
                              size="small" startIcon={<Cancel />}
                              onClick={() => setCancelDialog({ open: true, bookingId: b.id })}
                              sx={{
                                color: '#EF4444', fontSize: '0.8rem',
                                '&:hover': { bgcolor: 'rgba(239,68,68,0.1)' },
                              }}
                            >
                              Cancel
                            </Button>
                          </Box>
                        )}
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        )}
      </Container>

      {/* Cancel Confirmation Dialog */}
      <Dialog
        open={cancelDialog.open}
        onClose={() => setCancelDialog({ open: false, bookingId: null })}
        PaperProps={{ sx: { bgcolor: '#1F2937', borderRadius: 3, border: '1px solid rgba(255,255,255,0.06)' } }}
      >
        <DialogTitle sx={{ fontWeight: 700 }}>Cancel Booking?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#94A3B8' }}>
            Are you sure you want to cancel this booking? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button onClick={() => setCancelDialog({ open: false, bookingId: null })}
            sx={{ color: '#94A3B8' }}>
            Keep Booking
          </Button>
          <Button
            variant="contained" onClick={handleCancelBooking} disabled={cancelling}
            sx={{ bgcolor: '#EF4444', '&:hover': { bgcolor: '#DC2626' } }}
          >
            {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyBookingsPage;
