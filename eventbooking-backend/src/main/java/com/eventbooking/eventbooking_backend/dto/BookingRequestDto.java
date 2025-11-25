package com.eventbooking.eventbooking_backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class BookingRequestDto {
    @NotNull(message = "userId should not be empty")
    private Integer userId;
    @NotNull(message = "showId should not be empty")
    private Integer showId;
    @NotNull(message = "seatCount should not be empty")
    @Positive(message = "seatCount should be positive")
    private Integer seatCount;
}
