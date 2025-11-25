package com.eventbooking.eventbooking_backend.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class ShowRequestDto {
    @NotNull(message = "movieId should not be empty")
    private Integer movieId;
    @NotNull(message = "theatreId should not be empty")
    private Integer theatreId;
    @NotNull(message = "showDate should not be empty")
    @FutureOrPresent
    private LocalDate showDate;
    @NotNull(message = "showTime should not be empty")
    private LocalTime showTime;
    @NotNull(message = "price should not be empty")
    @Positive(message = "price should be a positive value")
    private Double price;
}
