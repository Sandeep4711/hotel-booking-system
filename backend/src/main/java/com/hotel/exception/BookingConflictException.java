package com.hotel.exception;

/**
 * Exception thrown when a booking conflicts with an existing one (overlapping dates).
 */
public class BookingConflictException extends RuntimeException {

    public BookingConflictException(String message) {
        super(message);
    }
}
