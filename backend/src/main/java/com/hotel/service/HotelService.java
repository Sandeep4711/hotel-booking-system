package com.hotel.service;

import com.hotel.dto.HotelResponse;
import com.hotel.entity.Hotel;
import com.hotel.exception.ResourceNotFoundException;
import com.hotel.repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for hotel-related operations.
 * Provides methods to list, search, and retrieve hotel details.
 */
@Service
@RequiredArgsConstructor
public class HotelService {

    private final HotelRepository hotelRepository;

    /**
     * Get all hotels with pagination support.
     * @param page Page number (0-indexed)
     * @param size Number of items per page
     * @return Page of HotelResponse DTOs
     */
    public Page<HotelResponse> getAllHotels(int page, int size) {
        Page<Hotel> hotels = hotelRepository.findAll(
                PageRequest.of(page, size, Sort.by("name").ascending()));
        return hotels.map(this::mapToResponse);
    }

    /**
     * Search hotels by location (case-insensitive, partial match).
     * @param location Location search string
     * @return List of matching hotels
     */
    public List<HotelResponse> searchByLocation(String location) {
        return hotelRepository.findByLocationContainingIgnoreCase(location)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    /**
     * Get a single hotel by its ID.
     * @param id Hotel ID
     * @return HotelResponse DTO
     * @throws ResourceNotFoundException if hotel not found
     */
    public HotelResponse getHotelById(Long id) {
        Hotel hotel = hotelRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Hotel not found with id: " + id));
        return mapToResponse(hotel);
    }

    /**
     * Map Hotel entity to HotelResponse DTO.
     */
    private HotelResponse mapToResponse(Hotel hotel) {
        return HotelResponse.builder()
                .id(hotel.getId())
                .name(hotel.getName())
                .location(hotel.getLocation())
                .description(hotel.getDescription())
                .imageUrl(hotel.getImageUrl())
                .rating(hotel.getRating())
                .totalRooms(hotel.getRooms() != null ? hotel.getRooms().size() : 0)
                .build();
    }
}
