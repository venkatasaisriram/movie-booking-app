package com.eventbooking.eventbooking_backend.mapper;

import com.eventbooking.eventbooking_backend.dto.BookingRequestDto;
import com.eventbooking.eventbooking_backend.dto.BookingResponseDto;
import com.eventbooking.eventbooking_backend.entity.Booking;
import com.eventbooking.eventbooking_backend.entity.Show;
import com.eventbooking.eventbooking_backend.entity.User;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class BookingMapper {
    public Booking dtoToEntity(BookingRequestDto dto, User user, Show show) {
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setShow(show);
        booking.setSeatCount(dto.getSeatCount());
        booking.setBookingTime(LocalDateTime.now());
        booking.setTotalAmount(show.getPrice() * dto.getSeatCount());
        return booking;
    }

    public BookingResponseDto entityToDto(Booking booking) {
        BookingResponseDto bookingResponseDto = new BookingResponseDto();
        bookingResponseDto.setBookingId(booking.getId());
        bookingResponseDto.setMovieTitle(booking.getShow().getMovie().getTitle());
        bookingResponseDto.setTheatreName(booking.getShow().getTheatre().getName());
        bookingResponseDto.setShowDate(booking.getShow().getShowDate());
        bookingResponseDto.setShowTime(booking.getShow().getShowTime());
        bookingResponseDto.setSeatCount(booking.getSeatCount());
        bookingResponseDto.setTotalAmount(booking.getTotalAmount());
        bookingResponseDto.setBookingTime(booking.getBookingTime());
        return bookingResponseDto;
    }
}
