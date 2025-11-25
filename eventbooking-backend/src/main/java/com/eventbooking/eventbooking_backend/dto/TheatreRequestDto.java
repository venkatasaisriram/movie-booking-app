package com.eventbooking.eventbooking_backend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TheatreRequestDto {
    @NotBlank(message = "Should not be blank")
    private String name;
    @NotBlank(message = "Should not be blank")
    private String location;
}
