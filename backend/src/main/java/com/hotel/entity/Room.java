package com.hotel.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

/**
 * Room entity representing a room within a hotel.
 * Each room belongs to one hotel and can have multiple bookings (non-overlapping).
 */
@Entity
@Table(name = "rooms")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 20)
    private String roomNumber;

    @Column(nullable = false, length = 50)
    private String type; // SINGLE, DOUBLE, SUITE, DELUXE

    @Column(nullable = false)
    private Double price; // Price per day

    @Column(nullable = false)
    @Builder.Default
    private Boolean available = true;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "hotel_id", nullable = false)
    @ToString.Exclude
    private Hotel hotel;

    @OneToMany(mappedBy = "room", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @ToString.Exclude
    private List<Booking> bookings;
}
