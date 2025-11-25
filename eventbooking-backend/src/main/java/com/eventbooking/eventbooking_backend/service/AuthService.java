package com.eventbooking.eventbooking_backend.service;


import com.eventbooking.eventbooking_backend.entity.Role;
import com.eventbooking.eventbooking_backend.entity.User;
import com.eventbooking.eventbooking_backend.exception.EmailAlreadyExistsException;
import com.eventbooking.eventbooking_backend.exception.EmailNotFoundException;
import com.eventbooking.eventbooking_backend.exception.InvalidPasswordException;
import com.eventbooking.eventbooking_backend.repository.UserRepository;
import com.eventbooking.eventbooking_backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    public User register(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException("Email Already Exits");
        }
        user.setRole(Role.USER);
        user.setPassword(encoder.encode(user.getPassword()));
        userRepository.save(user);
        return user;
    }

    public String login(String email, String password) {
        if (!userRepository.existsByEmail(email)) {
            throw new EmailNotFoundException("Email not found!!");
        }
        User user = userRepository.findByEmail(email).get();
        boolean isMatch = encoder.matches(password, user.getPassword());
        if (!isMatch) {
            throw new InvalidPasswordException("Password not Matched");
        }
        String token = jwtUtil.generateToken(user);
        return token;
    }
}
