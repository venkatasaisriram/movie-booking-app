package com.eventbooking.eventbooking_backend.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data
public class BookingResponseDto {
    private int bookingId;
    private String movieTitle;
    private String theatreName;
    private LocalDate showDate;
    private LocalTime showTime;
    private int seatCount;
    private double totalAmount;
    private LocalDateTime bookingTime;
}
