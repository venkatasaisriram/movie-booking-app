package com.eventbooking.eventbooking_backend.controller;

import com.eventbooking.eventbooking_backend.dto.TheatreRequestDto;
import com.eventbooking.eventbooking_backend.dto.TheatreResponseDto;
import com.eventbooking.eventbooking_backend.service.TheatreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theatres")
public class TheatreController {
    @Autowired
    private TheatreService theatreService;

    @PostMapping
    public TheatreResponseDto addTheatre(@RequestBody TheatreRequestDto theatreRequestDto) {
        return theatreService.addTheatre(theatreRequestDto);
    }

    @GetMapping
    public List<TheatreResponseDto> getAllTheatres() {
        return theatreService.getAllTheatres();
    }

    @GetMapping("/{id}")
    public TheatreResponseDto getTheatreById(@PathVariable int id) {
        return theatreService.getTheatreById(id);
    }

}
