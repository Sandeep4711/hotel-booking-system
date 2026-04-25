package com.hotel.controller;

import com.hotel.dto.HotelResponse;
import com.hotel.service.HotelService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller for hotel-related endpoints.
 * All endpoints are publicly accessible (no authentication required).
 */
@RestController
@RequestMapping("/api/hotels")
@RequiredArgsConstructor
public class HotelController {

    private final HotelService hotelService;

    /**
     * Get all hotels with pagination.
     * GET /api/hotels?page=0&size=10
     */
    @GetMapping
    public ResponseEntity<Page<HotelResponse>> getAllHotels(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(hotelService.getAllHotels(page, size));
    }

    /**
     * Search hotels by location.
     * GET /api/hotels/search?location=Mumbai
     */
    @GetMapping("/search")
    public ResponseEntity<List<HotelResponse>> searchHotels(
            @RequestParam String location) {
        return ResponseEntity.ok(hotelService.searchByLocation(location));
    }

    /**
     * Get a single hotel by ID.
     * GET /api/hotels/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<HotelResponse> getHotelById(@PathVariable Long id) {
        return ResponseEntity.ok(hotelService.getHotelById(id));
    }
}
