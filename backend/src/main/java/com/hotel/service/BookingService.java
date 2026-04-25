package com.hotel.service;

import com.hotel.dto.BookingRequest;
import com.hotel.dto.BookingResponse;
import com.hotel.entity.*;
import com.hotel.exception.BookingConflictException;
import com.hotel.exception.ResourceNotFoundException;
import com.hotel.repository.BookingRepository;
import com.hotel.repository.RoomRepository;
import com.hotel.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for booking operations.
 * Implements business logic for booking creation, validation, and overlap prevention.
 */
@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final RoomRepository roomRepository;

    /**
     * Create a new booking after validating dates and checking for conflicts.
     *
     * Business Rules:
     * 1. Check-in date must be today or in the future
     * 2. Check-out date must be after check-in date
     * 3. No overlapping bookings for the same room
     * 4. Total amount = price_per_day * number_of_days
     *
     * @param request BookingRequest with userId, roomId, check-in and check-out dates
     * @return BookingResponse with full booking details
     */
    @Transactional
    public BookingResponse createBooking(BookingRequest request) {
        // Validate dates
        validateDates(request.getCheckInTime(), request.getCheckOutTime());

        // Fetch user and room
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found with id: " + request.getUserId()));

        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Room not found with id: " + request.getRoomId()));

        // Check for overlapping bookings
        List<Booking> overlapping = bookingRepository.findOverlappingBookings(
                room.getId(),
                request.getCheckInTime(),
                request.getCheckOutTime(),
                BookingStatus.CONFIRMED
        );

        if (!overlapping.isEmpty()) {
            throw new BookingConflictException(
                    "Room " + room.getRoomNumber() + " is already booked for the selected dates. " +
                    "Please choose different dates.");
        }

        // Calculate total amount: price per day * number of days
        long numberOfDays = ChronoUnit.DAYS.between(
                request.getCheckInTime(), request.getCheckOutTime());
        double totalAmount = room.getPrice() * numberOfDays;

        // Create and save booking
        Booking booking = Booking.builder()
                .user(user)
                .room(room)
                .checkInTime(request.getCheckInTime())
                .checkOutTime(request.getCheckOutTime())
                .totalAmount(totalAmount)
                .status(BookingStatus.CONFIRMED)
                .build();

        Booking savedBooking = bookingRepository.save(booking);
        return mapToResponse(savedBooking);
    }

    /**
     * Get all bookings for a specific user.
     * @param userId User ID
     * @return List of BookingResponse DTOs ordered by check-in date descending
     */
    public List<BookingResponse> getUserBookings(Long userId) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id: " + userId);
        }

        return bookingRepository.findByUserIdOrderByCheckInTimeDesc(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Cancel a booking by changing its status to CANCELLED.
     * @param bookingId Booking ID
     * @return Updated BookingResponse
     */
    @Transactional
    public BookingResponse cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Booking not found with id: " + bookingId));

        if (booking.getStatus() == BookingStatus.CANCELLED) {
            throw new IllegalArgumentException("Booking is already cancelled");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        Booking updatedBooking = bookingRepository.save(booking);
        return mapToResponse(updatedBooking);
    }

    /**
     * Validate booking dates.
     * - Check-in must not be in the past
     * - Check-out must be after check-in
     */
    private void validateDates(LocalDate checkIn, LocalDate checkOut) {
        if (checkIn == null || checkOut == null) {
            throw new IllegalArgumentException("Check-in and check-out dates are required");
        }
        if (checkIn.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("Check-in date cannot be in the past");
        }
        if (checkOut.isBefore(checkIn) || checkOut.isEqual(checkIn)) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }
    }

    /**
     * Map Booking entity to BookingResponse DTO.
     */
    private BookingResponse mapToResponse(Booking booking) {
        return BookingResponse.builder()
                .id(booking.getId())
                .userId(booking.getUser().getId())
                .userName(booking.getUser().getName())
                .roomId(booking.getRoom().getId())
                .roomNumber(booking.getRoom().getRoomNumber())
                .roomType(booking.getRoom().getType())
                .hotelName(booking.getRoom().getHotel().getName())
                .hotelLocation(booking.getRoom().getHotel().getLocation())
                .checkInTime(booking.getCheckInTime())
                .checkOutTime(booking.getCheckOutTime())
                .totalAmount(booking.getTotalAmount())
                .status(booking.getStatus())
                .build();
    }
}
