package com.eventbooking.eventbooking_backend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDate;

@Data
public class MovieRequestDto {
    @NotBlank(message = "Movie title is required")
    @Size(min = 1, max=100)
    private String title;
    @Size(max = 500, message = "Maximum characters is 500")
    private String description;
    @NotBlank(message = "Language is required")
    private String language;
    @Positive(message = "Must be in positive")
    private int duration;
    @NotNull(message = "Cannot be empty")
    @PastOrPresent(message = "Movie should not be in future")
    private LocalDate releaseDate;
    @NotBlank(message = "Url is required")
    private String posterUrl;
}
