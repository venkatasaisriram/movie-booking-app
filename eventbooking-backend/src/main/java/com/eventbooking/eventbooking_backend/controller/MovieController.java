package com.eventbooking.eventbooking_backend.controller;

import com.eventbooking.eventbooking_backend.dto.MovieRequestDto;
import com.eventbooking.eventbooking_backend.dto.MovieResponseDto;
import com.eventbooking.eventbooking_backend.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
public class MovieController {
    @Autowired
    private MovieService movieService;

    @PostMapping
    public MovieResponseDto addMovie(@RequestBody MovieRequestDto movieRequestDto) {
        return movieService.addMovie(movieRequestDto);
    }

    @GetMapping
    public List<MovieResponseDto> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/{id}")
    public MovieResponseDto getMovieById(@PathVariable int id) {
        return movieService.getMovieById(id);
    }
}
