package com.eventbooking.eventbooking_backend.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class MovieResponseDto {
    private int id;
    private String title;
    private String description;
    private String language;
    private LocalDate releaseDate;
    private String posterUrl;
}
