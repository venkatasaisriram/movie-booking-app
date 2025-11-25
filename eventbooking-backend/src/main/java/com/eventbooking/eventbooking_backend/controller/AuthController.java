package com.eventbooking.eventbooking_backend.controller;

import com.eventbooking.eventbooking_backend.entity.User;
import com.eventbooking.eventbooking_backend.repository.UserRepository;
import com.eventbooking.eventbooking_backend.security.JwtUtil;
import com.eventbooking.eventbooking_backend.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
public class AuthController {
    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/api/auth/register")
    public User register(@RequestBody User user) {
        return authService.register(user);
    }

    @PostMapping("/api/auth/login")
    public String login(@RequestBody User user) {
        return authService.login(user.getEmail(), user.getPassword());
    }

    @GetMapping("/api/test/secure")
    public String secureEndPoint() {
        return "Your are inside secured API!!!!";
    }

    @GetMapping("/api/auth/me")
    public User getCurrentUser(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new RuntimeException("Token not found");
        }

        String token = authHeader.substring(7);
        String email = jwtUtil.extractUsername(token);

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

}
