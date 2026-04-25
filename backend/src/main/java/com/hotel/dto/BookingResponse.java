package com.hotel.dto;

import com.hotel.entity.BookingStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;

/**
 * DTO for booking responses with all relevant details.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BookingResponse {

    private Long id;
    private Long userId;
    private String userName;
    private Long roomId;
    private String roomNumber;
    private String roomType;
    private String hotelName;
    private String hotelLocation;
    private LocalDate checkInTime;
    private LocalDate checkOutTime;
    private Double totalAmount;
    private BookingStatus status;
}
