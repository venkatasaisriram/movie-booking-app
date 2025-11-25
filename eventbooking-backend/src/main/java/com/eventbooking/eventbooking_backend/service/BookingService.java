package com.eventbooking.eventbooking_backend.service;

import com.eventbooking.eventbooking_backend.dto.BookingRequestDto;
import com.eventbooking.eventbooking_backend.dto.BookingResponseDto;
import com.eventbooking.eventbooking_backend.entity.Booking;
import com.eventbooking.eventbooking_backend.entity.Show;
import com.eventbooking.eventbooking_backend.entity.User;
import com.eventbooking.eventbooking_backend.exception.NotFoundException;
import com.eventbooking.eventbooking_backend.mapper.BookingMapper;
import com.eventbooking.eventbooking_backend.repository.BookingRepository;
import com.eventbooking.eventbooking_backend.repository.ShowRepository;
import com.eventbooking.eventbooking_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private BookingMapper bookingMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ShowRepository showRepository;

    public BookingResponseDto addBooking(BookingRequestDto bookingRequestDto) {
        Optional<User> user = userRepository.findById(bookingRequestDto.getUserId());
        if (user.isEmpty()) {
            throw new NotFoundException("User not found");
        }
        Optional<Show> show = showRepository.findById(bookingRequestDto.getShowId());
        if (show.isEmpty()) {
            throw new NotFoundException("Show not found");
        }
        Booking booking = bookingMapper.dtoToEntity(bookingRequestDto, user.get(), show.get());
        Booking savedBooking = bookingRepository.save(booking);
        return bookingMapper.entityToDto(savedBooking);
    }

    public List<BookingResponseDto> getBookingByUser(Integer userId) {
        Optional<User> user = userRepository.findById(userId);
        if (user.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        List<Booking> bookings = bookingRepository.findByUserId(userId);
        List<BookingResponseDto> userList = new ArrayList<>();
        for (Booking book : bookings) {
            BookingResponseDto dto = bookingMapper.entityToDto(book);
            userList.add(dto);
        }
        return userList;
    }
}
