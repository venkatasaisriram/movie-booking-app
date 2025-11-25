package com.eventbooking.eventbooking_backend.repository;

import com.eventbooking.eventbooking_backend.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShowRepository extends JpaRepository<Show, Integer> {
    List<Show> findByMovieId(Integer movieId);
    List<Show> findByTheatreId(Integer theatreId);
}
