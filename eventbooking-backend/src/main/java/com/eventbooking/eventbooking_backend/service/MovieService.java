package com.eventbooking.eventbooking_backend.service;

import com.eventbooking.eventbooking_backend.dto.MovieRequestDto;
import com.eventbooking.eventbooking_backend.dto.MovieResponseDto;
import com.eventbooking.eventbooking_backend.entity.Movie;
import com.eventbooking.eventbooking_backend.exception.NotFoundException;
import com.eventbooking.eventbooking_backend.mapper.MovieMapper;
import com.eventbooking.eventbooking_backend.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class MovieService {

    @Autowired
    private MovieRepository movieRepository;

    @Autowired
    private MovieMapper movieMapper;

    public MovieResponseDto addMovie(MovieRequestDto movieDto) {
        Movie movie = movieMapper.dtoToEntity(movieDto);
        Movie savedMovie = movieRepository.save(movie);
        return movieMapper.entityToDto(savedMovie);
    }

    public List<MovieResponseDto> getAllMovies() {
        List<Movie> movies = movieRepository.findAll();
        List<MovieResponseDto> movieList = new ArrayList<>();
        for (Movie movie : movies) {
            MovieResponseDto dto = (movieMapper.entityToDto(movie));
            movieList.add(dto);
        }
        return movieList;
    }

    public MovieResponseDto getMovieById(int id) {
        Optional<Movie> movie = movieRepository.findById(id);
        if (movie.isEmpty()) {
            throw new NotFoundException("Movie Not Found!!!");
        }
        return movieMapper.entityToDto(movie.get());
    }

}
