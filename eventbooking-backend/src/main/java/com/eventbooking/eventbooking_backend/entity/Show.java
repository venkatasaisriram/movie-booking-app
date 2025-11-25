package com.eventbooking.eventbooking_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Entity
@Table(name = "shows")
public class Show {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @ManyToOne
    private Movie movie;
    @ManyToOne
    private Theatre theatre;
    private LocalDate showDate;
    private LocalTime showTime;
    private double price;
}
