package com.eventbooking.eventbooking_backend.service;

import com.eventbooking.eventbooking_backend.dto.MovieResponseDto;
import com.eventbooking.eventbooking_backend.dto.ShowRequestDto;
import com.eventbooking.eventbooking_backend.dto.ShowResponseDto;
import com.eventbooking.eventbooking_backend.entity.Movie;
import com.eventbooking.eventbooking_backend.entity.Show;
import com.eventbooking.eventbooking_backend.entity.Theatre;
import com.eventbooking.eventbooking_backend.exception.NotFoundException;
import com.eventbooking.eventbooking_backend.mapper.ShowMapper;
import com.eventbooking.eventbooking_backend.repository.MovieRepository;
import com.eventbooking.eventbooking_backend.repository.ShowRepository;
import com.eventbooking.eventbooking_backend.repository.TheatreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ShowService {
    @Autowired
    private ShowRepository showRepository;

    @Autowired
    private ShowMapper showMapper;

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private TheatreRepository theatreRepository;

    public ShowResponseDto addShow(ShowRequestDto dto) {
        Optional<Movie> movie1 = movieRepository.findById(dto.getMovieId());
        if (movie1.isEmpty()) {
            throw new RuntimeException("Movie not found");
        }
        Optional<Theatre> theatre1 = theatreRepository.findById(dto.getTheatreId());
        if (theatre1.isEmpty()) {
            throw new RuntimeException("Theatre not found");
        }
        Show show = showMapper.dtoToEntity(dto, movie1.get(), theatre1.get());
        Show savedShow = showRepository.save(show);
        return showMapper.entityToDto(savedShow);
    }

    public List<ShowResponseDto> getShowsByMovie(Integer movieId) {
        Optional<Movie> movie = movieRepository.findById(movieId);
        if (movie.isEmpty()) {
            throw new NotFoundException("Movie not found");
        }
        List<Show> shows = showRepository.findByMovieId(movieId);
        List<ShowResponseDto> showsList = new ArrayList<>();
        for (Show show : shows) {
            ShowResponseDto dto = showMapper.entityToDto(show);
            showsList.add(dto);
        }
        return showsList;
    }

    public List<ShowResponseDto> getShowsByTheatre(Integer theatreId) {
        Optional<Theatre> theatre = theatreRepository.findById(theatreId);
        if (theatre.isEmpty()) {
            throw new NotFoundException("Theatre not found");
        }
        List<Show> shows = showRepository.findByTheatreId(theatreId);
        List<ShowResponseDto> showsList = new ArrayList<>();
        for (Show show : shows) {
            ShowResponseDto dto = showMapper.entityToDto(show);
            showsList.add(dto);
        }
        return showsList;
    }

    public List<ShowResponseDto> getAllShows() {
        List<Show> shows = showRepository.findAll();
        List<ShowResponseDto> showList = new ArrayList<>();
        for (Show show : shows) {
            ShowResponseDto dto = (showMapper.entityToDto(show));
            showList.add(dto);
        }
        return showList;
    }

    public ShowResponseDto getShowById(int id) {
        Show show = showRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Show not found"));

        return showMapper.entityToDto(show);
    }

}
