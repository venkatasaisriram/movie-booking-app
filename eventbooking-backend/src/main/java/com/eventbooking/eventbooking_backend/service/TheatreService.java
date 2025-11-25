package com.eventbooking.eventbooking_backend.service;

import com.eventbooking.eventbooking_backend.dto.TheatreRequestDto;
import com.eventbooking.eventbooking_backend.dto.TheatreResponseDto;
import com.eventbooking.eventbooking_backend.entity.Theatre;
import com.eventbooking.eventbooking_backend.exception.NotFoundException;
import com.eventbooking.eventbooking_backend.mapper.TheatreMapper;
import com.eventbooking.eventbooking_backend.repository.TheatreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class TheatreService {
    @Autowired
    private TheatreRepository theatreRepository;

    @Autowired
    private TheatreMapper theatreMapper;

    public TheatreResponseDto addTheatre(TheatreRequestDto dto) {
        Theatre theatre = theatreMapper.dtoToEntity(dto);
        Theatre savedTheatre = theatreRepository.save(theatre);
        return theatreMapper.entityToDto(savedTheatre);
    }

    public List<TheatreResponseDto> getAllTheatres() {
        List<Theatre> theatres = theatreRepository.findAll();
        List<TheatreResponseDto> theatreList = new ArrayList<>();
        for (Theatre theatre : theatres) {
            TheatreResponseDto dto = theatreMapper.entityToDto(theatre);
            theatreList.add(dto);
        }
        return theatreList;
    }

    public TheatreResponseDto getTheatreById(int id) {
        Optional<Theatre> theatre = theatreRepository.findById(id);
        if (theatre.isEmpty()) {
            throw new NotFoundException("Theatre Not Found");
        }
        return theatreMapper.entityToDto(theatre.get());
    }
}
