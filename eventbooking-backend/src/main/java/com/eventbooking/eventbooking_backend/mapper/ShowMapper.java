//package com.eventbooking.eventbooking_backend.mapper;
//
//import com.eventbooking.eventbooking_backend.dto.ShowRequestDto;
//import com.eventbooking.eventbooking_backend.dto.ShowResponseDto;
//import com.eventbooking.eventbooking_backend.entity.Movie;
//import com.eventbooking.eventbooking_backend.entity.Show;
//import com.eventbooking.eventbooking_backend.entity.Theatre;
//import org.springframework.stereotype.Component;
//
//@Component
//public class ShowMapper {
//    public Show dtoToEntity(ShowRequestDto dto, Movie movie, Theatre theatre) {
//        Show show = new Show();
//        show.setMovie(movie);
//        show.setTheatre(theatre);
//        show.setShowDate(dto.getShowDate());
//        show.setShowTime(dto.getShowTime());
//        show.setPrice(dto.getPrice());
//        return show;
//    }
//
//    public ShowResponseDto entityToDto(Show show) {
//        ShowResponseDto showResponseDto = new ShowResponseDto();
//        showResponseDto.setId(show.getId());
//        showResponseDto.setMovieTitle(show.getMovie().getTitle());
//        showResponseDto.setTheatreName(show.getTheatre().getName());
//        showResponseDto.setShowDate(show.getShowDate());
//        showResponseDto.setShowTime(show.getShowTime());
//        showResponseDto.setPrice(show.getPrice());
//        return showResponseDto;
//    }
//}

package com.eventbooking.eventbooking_backend.mapper;

import com.eventbooking.eventbooking_backend.dto.ShowRequestDto;
import com.eventbooking.eventbooking_backend.dto.ShowResponseDto;
import com.eventbooking.eventbooking_backend.entity.Movie;
import com.eventbooking.eventbooking_backend.entity.Show;
import com.eventbooking.eventbooking_backend.entity.Theatre;
import org.springframework.stereotype.Component;

@Component
public class ShowMapper {

    public Show dtoToEntity(ShowRequestDto dto, Movie movie, Theatre theatre) {
        Show show = new Show();
        show.setMovie(movie);
        show.setTheatre(theatre);
        show.setShowDate(dto.getShowDate());
        show.setShowTime(dto.getShowTime());
        show.setPrice(dto.getPrice());
        return show;
    }

    public ShowResponseDto entityToDto(Show show) {
        ShowResponseDto dto = new ShowResponseDto();
        dto.setId(show.getId());
        dto.setShowDate(show.getShowDate());
        dto.setShowTime(show.getShowTime());
        dto.setPrice(show.getPrice());

        // IMPORTANT FIX
        dto.setMovieTitle(show.getMovie().getTitle());
        dto.setTheatreName(show.getTheatre().getName());

        return dto;
    }
}
