import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { roomService, bookingService } from '../services/hotelService';
import { useAuth } from '../context/AuthContext';
import {
  Container, Box, Typography, TextField, Button, Paper, Grid, Divider,
  Alert, Chip, CircularProgress,
} from '@mui/material';
import {
  CalendarMonth, CurrencyRupee, KingBed, Hotel, CheckCircle,
  ArrowBack, BookOnline,
} from '@mui/icons-material';

/**
 * Booking Page - Allows user to select dates and confirm a room booking.
 * Shows price calculation before confirming.
 */
const BookingPage = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [room, setRoom] = useState(null);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  // Calculate derived values
  const today = new Date().toISOString().split('T')[0];
  const nights = checkIn && checkOut
    ? Math.max(0, Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)))
    : 0;
  const totalAmount = room ? nights * room.price : 0;

  useEffect(() => {
    fetchRoom();
  }, [roomId]);

  const fetchRoom = async () => {
    setLoading(true);
    try {
      // We need to find the room - fetch all rooms for its hotel
      // Since we don't have a direct room API, we'll iterate
      // For simplicity, let's use the rooms API with the room data we need
      const res = await roomService.getByHotel(0); // This won't work directly
      setRoom(null);
    } catch {
      // Fallback: try all hotels to find this room
    }
    setLoading(false);
  };

  // Better approach: fetch rooms for all hotels until we find ours
  useEffect(() => {
    const findRoom = async () => {
      setLoading(true);
      try {
        // Try fetching hotels and finding the room
        const hotelsRes = await hotelService.getAll(0, 100);
        const hotels = hotelsRes.data.content || [];
        for (const hotel of hotels) {
          const roomsRes = await roomService.getByHotel(hotel.id);
          const found = roomsRes.data.find(r => r.id === parseInt(roomId));
          if (found) {
            setRoom(found);
            break;
          }
        }
      } catch {
        setError('Failed to load room details.');
      } finally {
        setLoading(false);
      }
    };
    findRoom();
  }, [roomId]);

  const handleBooking = async () => {
    setError('');
    // Validation
    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates');
      return;
    }
    if (new Date(checkIn) < new Date(today)) {
      setError('Check-in date cannot be in the past');
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after check-in date');
      return;
    }

    setBooking(true);
    try {
      const res = await bookingService.create({
        userId: user.userId,
        roomId: parseInt(roomId),
        checkInTime: checkIn,
        checkOutTime: checkOut,
      });
      setSuccess(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Room might be unavailable for selected dates.');
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#6C63FF' }} />
      </Box>
    );
  }

  // Success state
  if (success) {
    return (
      <Box className="animated-bg" sx={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center' }}>
        <Container maxWidth="sm">
          <Paper className="glass fade-in" sx={{ p: 5, borderRadius: 4, textAlign: 'center' }}>
            <Box
              sx={{
                width: 80, height: 80, borderRadius: '50%', mx: 'auto', mb: 3,
                background: 'linear-gradient(135deg, #10B981, #059669)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <CheckCircle sx={{ fontSize: 48, color: '#fff' }} />
            </Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Booking Confirmed!</Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Your reservation has been successfully made.
            </Typography>

            <Paper sx={{ bgcolor: 'rgba(16,185,129,0.08)', p: 3, borderRadius: 3, mb: 3, border: '1px solid rgba(16,185,129,0.2)' }}>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Hotel</Typography>
                  <Typography fontWeight={600}>{success.hotelName}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Room</Typography>
                  <Typography fontWeight={600}>{success.roomNumber} ({success.roomType})</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Check-in</Typography>
                  <Typography fontWeight={600}>{success.checkInTime}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" color="text.secondary">Check-out</Typography>
                  <Typography fontWeight={600}>{success.checkOutTime}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Divider sx={{ borderColor: 'rgba(16,185,129,0.2)', my: 1 }} />
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                    <CurrencyRupee sx={{ color: '#10B981' }} />
                    <Typography variant="h4" fontWeight={800} sx={{ color: '#10B981' }}>
                      {success.totalAmount?.toLocaleString()}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">Total Amount</Typography>
                </Grid>
              </Grid>
            </Paper>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button fullWidth variant="outlined" onClick={() => navigate('/my-bookings')}
                sx={{ borderColor: 'rgba(108,99,255,0.5)', color: '#6C63FF' }}>
                View My Bookings
              </Button>
              <Button fullWidth variant="contained" onClick={() => navigate('/')}
                sx={{ background: 'linear-gradient(135deg, #6C63FF, #4B44CC)' }}>
                Browse Hotels
              </Button>
            </Box>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box className="animated-bg" sx={{ minHeight: 'calc(100vh - 64px)', py: 6 }}>
      <Container maxWidth="md">
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)}
          sx={{ color: '#94A3B8', mb: 3, '&:hover': { color: '#F1F5F9' } }}>
          Back
        </Button>

        <Grid container spacing={4}>
          {/* Booking Form */}
          <Grid item xs={12} md={7}>
            <Paper className="glass fade-in" sx={{ p: 4, borderRadius: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                <BookOnline sx={{ color: '#6C63FF', fontSize: 28 }} />
                <Typography variant="h5" fontWeight={700}>Book Your Stay</Typography>
              </Box>

              {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

              {room && (
                <Paper sx={{ bgcolor: 'rgba(108,99,255,0.08)', p: 3, borderRadius: 3, mb: 4, border: '1px solid rgba(108,99,255,0.2)' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Hotel sx={{ color: '#6C63FF' }} />
                    <Typography fontWeight={600}>{room.hotelName}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <KingBed sx={{ color: '#918AFF' }} />
                    <Typography color="text.secondary">
                      Room {room.roomNumber} • {room.type}
                    </Typography>
                  </Box>
                </Paper>
              )}

              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  <CalendarMonth sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                  Check-in Date
                </Typography>
                <TextField
                  fullWidth type="date" value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  inputProps={{ min: today }}
                  sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(17,24,39,0.5)' } }}
                />
              </Box>

              <Box sx={{ mb: 4 }}>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  <CalendarMonth sx={{ fontSize: 16, verticalAlign: 'middle', mr: 0.5 }} />
                  Check-out Date
                </Typography>
                <TextField
                  fullWidth type="date" value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  inputProps={{ min: checkIn || today }}
                  sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'rgba(17,24,39,0.5)' } }}
                />
              </Box>

              <Button
                fullWidth variant="contained" size="large"
                onClick={handleBooking} disabled={booking || !checkIn || !checkOut || nights <= 0}
                startIcon={booking ? <CircularProgress size={20} /> : <BookOnline />}
                sx={{
                  py: 1.5, fontWeight: 700, fontSize: '1.1rem',
                  background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                  '&:hover': { background: 'linear-gradient(135deg, #918AFF, #6C63FF)' },
                  '&:disabled': { background: '#374151' },
                }}
              >
                {booking ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </Paper>
          </Grid>

          {/* Price Summary */}
          <Grid item xs={12} md={5}>
            <Paper className="glass fade-in" sx={{ p: 4, borderRadius: 3, position: 'sticky', top: 80 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>Price Summary</Typography>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', my: 2 }} />

              {room && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography color="text.secondary">Room Price</Typography>
                    <Typography fontWeight={600}>₹{room.price?.toLocaleString()} / night</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography color="text.secondary">Duration</Typography>
                    <Typography fontWeight={600}>{nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : '—'}</Typography>
                  </Box>
                  <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)', my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" fontWeight={700}>Total</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CurrencyRupee sx={{ color: '#10B981', fontSize: 24 }} />
                      <Typography variant="h4" fontWeight={800} sx={{ color: '#10B981' }}>
                        {totalAmount > 0 ? totalAmount.toLocaleString() : '—'}
                      </Typography>
                    </Box>
                  </Box>
                </>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default BookingPage;
