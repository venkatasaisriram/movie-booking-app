//package com.eventbooking.eventbooking_backend.security;
//
//import com.eventbooking.eventbooking_backend.entity.User;
//import com.eventbooking.eventbooking_backend.repository.UserRepository;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
//import org.springframework.security.core.authority.SimpleGrantedAuthority;
//import org.springframework.security.core.context.SecurityContextHolder;
//import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
//import org.springframework.stereotype.Component;
//import org.springframework.web.filter.OncePerRequestFilter;
//
//import java.io.IOException;
//import java.util.List;
//
//@Component
//public class JwtAuthFilter extends OncePerRequestFilter {
//
//    @Autowired
//    private JwtUtil jwtUtil;
//
//    @Autowired
//    private UserRepository userRepository;
//
//    protected void doFilterInternal(HttpServletRequest request,
//                                    HttpServletResponse response,
//                                    FilterChain filterChain) throws ServletException, IOException {
//        //Reads the authorization header...
//        String authHeader = request.getHeader("Authorization");
//        String token = null;
//        String email = null;
//        String role = null;
//
//        // Checks whether contains Bearer or not...
//        if (authHeader != null && authHeader.startsWith("Bearer ")) {
//            token = authHeader.substring(7);
//            email = jwtUtil.extractUsername(token);
//            role = jwtUtil.extractRole(token);
//        }
//
//        // If token is valid and user is not logged in
//        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
//            User user = userRepository.findByEmail(email).orElse(null);
//
//            if (user != null && !jwtUtil.isTokenExpired(token)) {
//                SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + role);
//                List<SimpleGrantedAuthority> authorities = List.of(authority);
//                // Create authentication object
//                UsernamePasswordAuthenticationToken authToken =
//                        new UsernamePasswordAuthenticationToken(user, null, authorities);
//                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
//
//                // Store authentication in security context
//                SecurityContextHolder.getContext().setAuthentication(authToken);
//            }
//        }
//        // continue filter chain
//        filterChain.doFilter(request, response);
//    }
//}

package com.eventbooking.eventbooking_backend.security;

import com.eventbooking.eventbooking_backend.entity.User;
import com.eventbooking.eventbooking_backend.repository.UserRepository;
import io.jsonwebtoken.ExpiredJwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepository userRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");
        String token = null;
        String email = null;
        String role = null;

        // Safely extract the token
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            token = authHeader.substring(7);

            try {
                email = jwtUtil.extractUsername(token);
                role = jwtUtil.extractRole(token);

            } catch (ExpiredJwtException e) {
                // Token is expired — allow request to continue WITHOUT authentication
                filterChain.doFilter(request, response);
                return;
            } catch (Exception e) {
                // Any invalid token → just continue
                filterChain.doFilter(request, response);
                return;
            }
        }

        // Token is valid → authenticate the user
        if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            User user = userRepository.findByEmail(email).orElse(null);

            if (user != null && !jwtUtil.isTokenExpired(token)) {
                SimpleGrantedAuthority authority = new SimpleGrantedAuthority("ROLE_" + role);
                List<SimpleGrantedAuthority> authorities = List.of(authority);

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(user, null, authorities);

                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }

        filterChain.doFilter(request, response);
    }
}
