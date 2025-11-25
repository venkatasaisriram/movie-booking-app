package com.eventbooking.eventbooking_backend.mapper;

import com.eventbooking.eventbooking_backend.dto.MovieRequestDto;
import com.eventbooking.eventbooking_backend.dto.MovieResponseDto;
import com.eventbooking.eventbooking_backend.entity.Movie;
import org.springframework.stereotype.Component;

@Component
public class MovieMapper {
    public Movie dtoToEntity(MovieRequestDto dto) {
        Movie movie = new Movie();
        movie.setTitle(dto.getTitle());
        movie.setDescription(dto.getDescription());
        movie.setLanguage(dto.getLanguage());
        movie.setDuration(dto.getDuration());
        movie.setReleaseDate(dto.getReleaseDate());
        movie.setPosterUrl(dto.getPosterUrl());
        return movie;
    }

    public MovieResponseDto entityToDto(Movie movie) {
        MovieResponseDto movieResponseDto = new MovieResponseDto();
        movieResponseDto.setId(movie.getId());
        movieResponseDto.setTitle(movie.getTitle());
        movieResponseDto.setDescription(movie.getDescription());
        movieResponseDto.setLanguage(movie.getLanguage());
        movieResponseDto.setReleaseDate(movie.getReleaseDate());
        movieResponseDto.setPosterUrl(movie.getPosterUrl());
        return movieResponseDto;
    }
}
