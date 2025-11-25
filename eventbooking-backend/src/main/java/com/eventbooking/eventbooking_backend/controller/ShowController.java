package com.eventbooking.eventbooking_backend.controller;

import com.eventbooking.eventbooking_backend.dto.ShowRequestDto;
import com.eventbooking.eventbooking_backend.dto.ShowResponseDto;
import com.eventbooking.eventbooking_backend.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
public class ShowController {

    @Autowired
    private ShowService showService;

    @PostMapping
    public ShowResponseDto addShow(@RequestBody ShowRequestDto showRequestDto) {
        return showService.addShow(showRequestDto);
    }

    @GetMapping
    public List<ShowResponseDto> getAllShows() {
        return showService.getAllShows();
    }

    @GetMapping("/movie/{movieId}")
    public List<ShowResponseDto> getShowsByMovie(@PathVariable int movieId) {
        return showService.getShowsByMovie(movieId);
    }

    @GetMapping("/theatre/{theatreId}")
    public List<ShowResponseDto> getShowsByTheatre(@PathVariable int theatreId) {
        return showService.getShowsByTheatre(theatreId);
    }

    @GetMapping("/{id}")
    public ShowResponseDto getShowById(@PathVariable int id) {
        return showService.getShowById(id);
    }

}
