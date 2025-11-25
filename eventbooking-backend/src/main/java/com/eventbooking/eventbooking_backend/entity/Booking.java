package com.eventbooking.eventbooking_backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Show show;

    private int seatCount;

    private double totalAmount;

    private LocalDateTime bookingTime;

}
