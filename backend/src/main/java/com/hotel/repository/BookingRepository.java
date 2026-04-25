package com.hotel.repository;

import com.hotel.entity.Booking;
import com.hotel.entity.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

/**
 * Repository for Booking entity operations.
 * Includes custom query to check for overlapping bookings.
 */
@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {

    /**
     * Find all bookings for a specific user, ordered by check-in date descending.
     */
    List<Booking> findByUserIdOrderByCheckInTimeDesc(Long userId);

    /**
     * Check if there are any overlapping bookings for a given room and date range.
     * A booking overlaps if: (newCheckIn < existingCheckOut) AND (newCheckOut > existingCheckIn)
     * Only considers CONFIRMED bookings (not CANCELLED ones).
     */
    @Query("SELECT b FROM Booking b WHERE b.room.id = :roomId " +
           "AND b.status = :status " +
           "AND b.checkInTime < :checkOut " +
           "AND b.checkOutTime > :checkIn")
    List<Booking> findOverlappingBookings(
            @Param("roomId") Long roomId,
            @Param("checkIn") LocalDate checkIn,
            @Param("checkOut") LocalDate checkOut,
            @Param("status") BookingStatus status
    );
}
