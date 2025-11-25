package com.eventbooking.eventbooking_backend.mapper;

import com.eventbooking.eventbooking_backend.dto.TheatreRequestDto;
import com.eventbooking.eventbooking_backend.dto.TheatreResponseDto;
import com.eventbooking.eventbooking_backend.entity.Theatre;
import org.springframework.stereotype.Component;

@Component
public class TheatreMapper {
    public Theatre dtoToEntity(TheatreRequestDto theatreDto) {
        Theatre theatre = new Theatre();
        theatre.setName(theatreDto.getName());
        theatre.setLocation(theatreDto.getLocation());
        return theatre;
    }

    public TheatreResponseDto entityToDto(Theatre theatre) {
        TheatreResponseDto theatreResponseDto = new TheatreResponseDto();
        theatreResponseDto.setId(theatre.getId());
        theatreResponseDto.setName(theatre.getName());
        theatreResponseDto.setLocation(theatre.getLocation());
        return theatreResponseDto;
    }
}
