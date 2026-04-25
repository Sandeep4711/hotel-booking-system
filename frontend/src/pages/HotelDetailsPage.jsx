import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { hotelService, roomService } from '../services/hotelService';
import { useAuth } from '../context/AuthContext';
import {
  Container, Box, Typography, Grid, Card, CardContent, Button, Chip,
  Skeleton, Alert, Divider, Paper,
} from '@mui/material';
import {
  LocationOn, Star, KingBed, SingleBed, Weekend, AutoAwesome,
  CurrencyRupee, ArrowBack, BookOnline,
} from '@mui/icons-material';

/**
 * Hotel Details Page - Shows hotel info and available rooms.
 * Users can select a room to proceed to booking.
 */

// Map room type to icon and color
const roomTypeConfig = {
  SINGLE: { icon: <SingleBed />, color: '#10B981', label: 'Single Room' },
  DOUBLE: { icon: <KingBed />, color: '#6C63FF', label: 'Double Room' },
  SUITE: { icon: <AutoAwesome />, color: '#F59E0B', label: 'Suite' },
  DELUXE: { icon: <Weekend />, color: '#FF6B9D', label: 'Deluxe Room' },
};

const HotelDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    setLoading(true);
    setError('');
    try {
      const [hotelRes, roomsRes] = await Promise.all([
        hotelService.getById(id),
        roomService.getByHotel(id),
      ]);
      setHotel(hotelRes.data);
      setRooms(roomsRes.data);
    } catch {
      setError('Failed to load hotel details.');
    } finally {
      setLoading(false);
    }
  };

  const handleBookRoom = (roomId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/booking/${roomId}`);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Skeleton variant="rectangular" height={300} sx={{ borderRadius: 3, mb: 4 }} />
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} key={i}>
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 3 }} />
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Alert severity="error" sx={{ borderRadius: 2 }}>{error}</Alert>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hotel Header with Background Image */}
      <Box
        sx={{
          height: { xs: 250, md: 350 }, position: 'relative', overflow: 'hidden',
          backgroundImage: `url(${hotel?.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200'})`,
          backgroundSize: 'cover', backgroundPosition: 'center',
          '&::after': {
            content: '""', position: 'absolute', inset: 0,
            background: 'linear-gradient(to top, #0A0E1A 0%, rgba(10,14,26,0.3) 100%)',
          },
        }}
      >
        <Container
          maxWidth="lg"
          sx={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', pb: 4 }}
        >
          <Box>
            <Button
              startIcon={<ArrowBack />} onClick={() => navigate('/')}
              sx={{ color: '#F1F5F9', mb: 2, '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}
            >
              Back to Hotels
            </Button>
            <Typography variant="h3" fontWeight={800} sx={{ color: '#F1F5F9', mb: 1 }}>
              {hotel?.name}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Chip
                icon={<LocationOn sx={{ color: '#FF6B9D !important' }} />}
                label={hotel?.location}
                sx={{ bgcolor: 'rgba(255,107,157,0.15)', color: '#FF6B9D', border: '1px solid rgba(255,107,157,0.3)' }}
              />
              <Chip
                icon={<Star sx={{ color: '#F59E0B !important' }} />}
                label={`${hotel?.rating} Rating`}
                sx={{ bgcolor: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.3)' }}
              />
              <Chip
                label={`${rooms.length} Rooms`}
                sx={{ bgcolor: 'rgba(108,99,255,0.15)', color: '#918AFF', border: '1px solid rgba(108,99,255,0.3)' }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Description */}
        <Paper className="glass" sx={{ p: 4, borderRadius: 3, mb: 5 }}>
          <Typography variant="h5" fontWeight={700} gutterBottom>About this Hotel</Typography>
          <Typography color="text.secondary" sx={{ lineHeight: 1.8, fontSize: '1.05rem' }}>
            {hotel?.description}
          </Typography>
        </Paper>

        {/* Rooms Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <KingBed sx={{ color: '#6C63FF', fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Available Rooms</Typography>
        </Box>

        <Grid container spacing={3} className="stagger-children">
          {rooms.map((room) => {
            const config = roomTypeConfig[room.type] || roomTypeConfig.SINGLE;
            return (
              <Grid item xs={12} sm={6} key={room.id}>
                <Card
                  className="hover-lift"
                  sx={{
                    borderRadius: 3, overflow: 'hidden',
                    bgcolor: '#111827',
                    border: `1px solid rgba(255,255,255,0.06)`,
                    transition: 'border-color 0.3s ease',
                    '&:hover': { borderColor: config.color + '40' },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Box>
                        <Typography variant="h6" fontWeight={700}>Room {room.roomNumber}</Typography>
                        <Chip
                          icon={config.icon}
                          label={config.label}
                          size="small"
                          sx={{
                            mt: 1, bgcolor: config.color + '15', color: config.color,
                            border: `1px solid ${config.color}40`,
                            '& .MuiChip-icon': { color: config.color },
                          }}
                        />
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', color: '#10B981' }}>
                          <CurrencyRupee sx={{ fontSize: 20 }} />
                          <Typography variant="h5" fontWeight={800}>{room.price?.toLocaleString()}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary">per night</Typography>
                      </Box>
                    </Box>
                    <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.06)' }} />
                    <Button
                      fullWidth variant="contained"
                      startIcon={<BookOnline />}
                      onClick={() => handleBookRoom(room.id)}
                      sx={{
                        py: 1.2, fontWeight: 700,
                        background: `linear-gradient(135deg, ${config.color}, ${config.color}CC)`,
                        '&:hover': { opacity: 0.9, transform: 'none' },
                      }}
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {rooms.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <KingBed sx={{ fontSize: 80, color: '#374151', mb: 2 }} />
            <Typography variant="h5" color="text.secondary">No rooms available</Typography>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default HotelDetailsPage;
