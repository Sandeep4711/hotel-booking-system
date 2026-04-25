-- ============================================
-- Sample Data for Hotel Booking Management System
-- ============================================

-- Insert sample hotels (ON DUPLICATE KEY to avoid errors on restart)
INSERT IGNORE INTO hotels (id, name, location, description, image_url, rating) VALUES
(1, 'The Grand Palace', 'Mumbai, Maharashtra', 'Experience luxury at its finest with panoramic city views, world-class dining, and an infinity pool overlooking the Arabian Sea.', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800', 4.8),
(2, 'Royal Heritage Resort', 'Jaipur, Rajasthan', 'A majestic heritage property blending traditional Rajasthani architecture with modern amenities. Features spa, cultural shows, and royal dining.', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800', 4.6),
(3, 'Ocean Breeze Hotel', 'Goa', 'Beachfront paradise with private beach access, water sports, tropical gardens, and sunset-view restaurants serving fresh seafood.', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800', 4.5),
(4, 'Mountain View Lodge', 'Manali, Himachal Pradesh', 'Nestled in the Himalayas with breathtaking mountain views, adventure activities, bonfire nights, and cozy wooden cabins.', 'https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=800', 4.7),
(5, 'City Star Business Hotel', 'Bangalore, Karnataka', 'Premium business hotel in the tech hub with conference facilities, high-speed WiFi, rooftop bar, and proximity to IT parks.', 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800', 4.3),
(6, 'Lakeside Serenity Resort', 'Udaipur, Rajasthan', 'Romantic lakeside retreat with boat rides, candlelight dining, spa treatments, and views of the City Palace.', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800', 4.9),
(7, 'Backwater Bliss Resort', 'Alleppey, Kerala', 'Tranquil backwater resort offering houseboat experiences, Ayurvedic treatments, Kerala cuisine, and lush green surroundings.', 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800', 4.4),
(8, 'Himalayan Heights Hotel', 'Shimla, Himachal Pradesh', 'Colonial-era charm meets modern comfort with panoramic Himalayan views, heritage walks, and pine forest trails.', 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800', 4.5);

-- Insert sample rooms for each hotel
INSERT IGNORE INTO rooms (id, room_number, type, price, available, hotel_id) VALUES
-- The Grand Palace (Mumbai)
(1, '101', 'SINGLE', 3500.00, true, 1),
(2, '102', 'DOUBLE', 5500.00, true, 1),
(3, '201', 'SUITE', 12000.00, true, 1),
(4, '202', 'DELUXE', 8500.00, true, 1),
(5, '301', 'SINGLE', 3500.00, true, 1),

-- Royal Heritage Resort (Jaipur)
(6, '101', 'SINGLE', 2800.00, true, 2),
(7, '102', 'DOUBLE', 4500.00, true, 2),
(8, '201', 'SUITE', 9500.00, true, 2),
(9, '202', 'DELUXE', 7000.00, true, 2),

-- Ocean Breeze Hotel (Goa)
(10, 'A1', 'SINGLE', 3000.00, true, 3),
(11, 'A2', 'DOUBLE', 5000.00, true, 3),
(12, 'B1', 'SUITE', 11000.00, true, 3),
(13, 'B2', 'DELUXE', 7500.00, true, 3),

-- Mountain View Lodge (Manali)
(14, 'C1', 'SINGLE', 2500.00, true, 4),
(15, 'C2', 'DOUBLE', 4000.00, true, 4),
(16, 'C3', 'SUITE', 8000.00, true, 4),
(17, 'C4', 'DELUXE', 6000.00, true, 4),

-- City Star Business Hotel (Bangalore)
(18, '401', 'SINGLE', 3200.00, true, 5),
(19, '402', 'DOUBLE', 5200.00, true, 5),
(20, '501', 'SUITE', 10000.00, true, 5),
(21, '502', 'DELUXE', 7800.00, true, 5),

-- Lakeside Serenity Resort (Udaipur)
(22, 'L1', 'SINGLE', 4000.00, true, 6),
(23, 'L2', 'DOUBLE', 6500.00, true, 6),
(24, 'L3', 'SUITE', 15000.00, true, 6),
(25, 'L4', 'DELUXE', 10000.00, true, 6),

-- Backwater Bliss Resort (Kerala)
(26, 'K1', 'SINGLE', 2800.00, true, 7),
(27, 'K2', 'DOUBLE', 4500.00, true, 7),
(28, 'K3', 'SUITE', 9000.00, true, 7),
(29, 'K4', 'DELUXE', 6500.00, true, 7),

-- Himalayan Heights Hotel (Shimla)
(30, 'H1', 'SINGLE', 2600.00, true, 8),
(31, 'H2', 'DOUBLE', 4200.00, true, 8),
(32, 'H3', 'SUITE', 8500.00, true, 8),
(33, 'H4', 'DELUXE', 6200.00, true, 8);
