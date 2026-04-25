import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { hotelService } from '../services/hotelService';
import {
  Container, Box, Typography, TextField, Grid, Card, CardMedia, CardContent,
  CardActions, Button, Chip, Rating, InputAdornment, Pagination, Skeleton,
  Alert,
} from '@mui/material';
import { Search, LocationOn, Star, ArrowForward, Hotel } from '@mui/icons-material';

/**
 * Home Page - Displays hero section and hotel listings with search.
 * Supports pagination and location-based filtering.
 */
const HomePage = () => {
  const [hotels, setHotels] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  // Fetch hotels on mount and page change
  useEffect(() => {
    if (!isSearching) fetchHotels(page - 1);
  }, [page, isSearching]);

  const fetchHotels = async (pageNum) => {
    setLoading(true);
    setError('');
    try {
      const res = await hotelService.getAll(pageNum, 6);
      setHotels(res.data.content);
      setTotalPages(res.data.totalPages);
    } catch {
      setError('Failed to load hotels. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Search hotels by location
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setIsSearching(false);
      setPage(1);
      return;
    }
    setLoading(true);
    setError('');
    setIsSearching(true);
    try {
      const res = await hotelService.search(searchQuery);
      setHotels(res.data);
      setTotalPages(1);
    } catch {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
    setPage(1);
  };

  return (
    <Box>
      {/* Hero Section */}
      <Box
        className="animated-bg"
        sx={{
          py: { xs: 8, md: 12 }, position: 'relative', overflow: 'hidden',
          '&::before': {
            content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'radial-gradient(ellipse at 30% 50%, rgba(108,99,255,0.15) 0%, transparent 70%)',
          },
          '&::after': {
            content: '""', position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'radial-gradient(ellipse at 70% 50%, rgba(255,107,157,0.1) 0%, transparent 70%)',
          },
        }}
      >
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <Typography
            variant="h2" fontWeight={800}
            sx={{
              mb: 2, fontSize: { xs: '2rem', md: '3.5rem' }, lineHeight: 1.2,
              background: 'linear-gradient(135deg, #F1F5F9 0%, #94A3B8 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}
          >
            Find Your Perfect Stay
          </Typography>
          <Typography
            variant="h6" color="text.secondary"
            sx={{ mb: 5, maxWidth: 600, mx: 'auto', fontWeight: 400 }}
          >
            Discover handpicked hotels at unbeatable prices. Book with confidence, travel with joy.
          </Typography>

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex', gap: 2, maxWidth: 600, mx: 'auto',
              flexDirection: { xs: 'column', sm: 'row' },
            }}
          >
            <TextField
              fullWidth placeholder="Search by location..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start"><Search sx={{ color: '#6C63FF' }} /></InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(17,24,39,0.8)', backdropFilter: 'blur(10px)',
                  '& fieldset': { borderColor: 'rgba(108,99,255,0.3)' },
                  '&:hover fieldset': { borderColor: '#6C63FF' },
                  '&.Mui-focused fieldset': { borderColor: '#6C63FF' },
                },
              }}
            />
            <Button
              variant="contained" onClick={handleSearch}
              sx={{
                px: 4, whiteSpace: 'nowrap',
                background: 'linear-gradient(135deg, #6C63FF, #4B44CC)',
                '&:hover': { background: 'linear-gradient(135deg, #918AFF, #6C63FF)' },
              }}
            >
              Search
            </Button>
          </Box>
          {isSearching && (
            <Chip
              label={`Searching: "${searchQuery}"`} onDelete={clearSearch}
              sx={{ mt: 2, bgcolor: 'rgba(108,99,255,0.15)', color: '#918AFF' }}
            />
          )}
        </Container>
      </Box>

      {/* Hotel Listings */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
          <Hotel sx={{ color: '#6C63FF', fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>
            {isSearching ? 'Search Results' : 'Featured Hotels'}
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <Grid container spacing={3} className="stagger-children">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
                    <Skeleton variant="rectangular" height={200} />
                    <CardContent>
                      <Skeleton variant="text" height={32} />
                      <Skeleton variant="text" width="60%" />
                      <Skeleton variant="text" />
                    </CardContent>
                  </Card>
                </Grid>
              ))
            : hotels.map((hotel) => (
                <Grid item xs={12} sm={6} md={4} key={hotel.id}>
                  <Card
                    className="hover-lift"
                    sx={{
                      borderRadius: 3, overflow: 'hidden', height: '100%',
                      display: 'flex', flexDirection: 'column',
                      bgcolor: '#111827', cursor: 'pointer',
                      '&:hover .hotel-image': { transform: 'scale(1.05)' },
                    }}
                    onClick={() => navigate(`/hotels/${hotel.id}`)}
                  >
                    <Box sx={{ overflow: 'hidden', height: 200 }}>
                      <CardMedia
                        component="img" height="200"
                        image={hotel.imageUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'}
                        alt={hotel.name} className="hotel-image"
                        sx={{ transition: 'transform 0.5s ease', objectFit: 'cover' }}
                      />
                    </Box>
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                        <Typography variant="h6" fontWeight={700} sx={{ lineHeight: 1.3 }}>
                          {hotel.name}
                        </Typography>
                        <Chip
                          icon={<Star sx={{ fontSize: 16, color: '#F59E0B !important' }} />}
                          label={hotel.rating}
                          size="small"
                          sx={{
                            bgcolor: 'rgba(245,158,11,0.1)', color: '#F59E0B',
                            border: '1px solid rgba(245,158,11,0.3)', fontWeight: 700,
                          }}
                        />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 2 }}>
                        <LocationOn sx={{ fontSize: 18, color: '#FF6B9D' }} />
                        <Typography variant="body2" color="text.secondary">
                          {hotel.location}
                        </Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{
                        display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}>
                        {hotel.description}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button
                        fullWidth variant="outlined" endIcon={<ArrowForward />}
                        sx={{
                          borderColor: 'rgba(108,99,255,0.4)', color: '#6C63FF',
                          '&:hover': { borderColor: '#6C63FF', bgcolor: 'rgba(108,99,255,0.1)' },
                        }}
                      >
                        View Rooms
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))
          }
        </Grid>

        {!loading && hotels.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Hotel sx={{ fontSize: 80, color: '#374151', mb: 2 }} />
            <Typography variant="h5" color="text.secondary">
              No hotels found
            </Typography>
            <Typography color="text.secondary">Try a different location</Typography>
          </Box>
        )}

        {/* Pagination */}
        {!isSearching && totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
            <Pagination
              count={totalPages} page={page}
              onChange={(_, val) => setPage(val)}
              sx={{
                '& .MuiPaginationItem-root': { color: '#94A3B8' },
                '& .Mui-selected': { bgcolor: '#6C63FF !important', color: '#fff' },
              }}
            />
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default HomePage;
