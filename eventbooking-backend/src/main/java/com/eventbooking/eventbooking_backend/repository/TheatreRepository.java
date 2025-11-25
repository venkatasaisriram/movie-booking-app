package com.eventbooking.eventbooking_backend.repository;

import com.eventbooking.eventbooking_backend.entity.Theatre;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TheatreRepository extends JpaRepository<Theatre, Integer> {
}
