package com.eventbooking.eventbooking_backend.controller;

import com.eventbooking.eventbooking_backend.dto.BookingRequestDto;
import com.eventbooking.eventbooking_backend.dto.BookingResponseDto;
import com.eventbooking.eventbooking_backend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public BookingResponseDto addBooking(@RequestBody BookingRequestDto dto) {
        return bookingService.addBooking(dto);
    }

    @GetMapping("/user/{userId}")
    public List<BookingResponseDto> getBookingByUser(@PathVariable Integer userId) {
        return bookingService.getBookingByUser(userId);
    }

}
