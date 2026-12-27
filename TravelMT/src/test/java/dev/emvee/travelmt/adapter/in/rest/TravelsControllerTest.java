package dev.emvee.travelmt.adapter.in.rest;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.usecase.travel.TravelsUseCases;
import dev.emvee.travelmt.testutil.TravelTestUtil;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.ObjectMapper;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(TravelsController.class)
class TravelsControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private TravelsUseCases travelsUseCases;

    @Test
    void returnsAllTravels() throws Exception {
        Travel travel = TravelTestUtil.travel().build();
        when(travelsUseCases.getAllTravels()).thenReturn(List.of(travel));

        mockMvc.perform(get("/travels"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("travel-1"))
                .andExpect(jsonPath("$[0].name").value("Paris trip"));

        verify(travelsUseCases).getAllTravels();
    }

    @Test
    void returnsTravelById() throws Exception {
        Travel travel = TravelTestUtil.travel().build();
        when(travelsUseCases.getTravelById("travel-1")).thenReturn(travel);

        mockMvc.perform(get("/travels/travel-1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("travel-1"))
                .andExpect(jsonPath("$.name").value("Paris trip"));

        verify(travelsUseCases).getTravelById("travel-1");
    }

    @Test
    void createsTravel() throws Exception {
        Travel travel = TravelTestUtil.travel().build();
        when(travelsUseCases.createTravel(any(Travel.class))).thenReturn(travel);

        mockMvc.perform(post("/travels")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(travel)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("travel-1"))
                .andExpect(jsonPath("$.location").value("Paris"));

        verify(travelsUseCases).createTravel(travel);
    }

    @Test
    void updatesTravel() throws Exception {
        Travel travel = TravelTestUtil.travel().build();

        mockMvc.perform(put("/travels")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(travel)))
                .andExpect(status().isOk());

        verify(travelsUseCases).updateTravel(travel);
    }

    @Test
    void deletesTravelById() throws Exception {
        mockMvc.perform(delete("/travels/travel-1"))
                .andExpect(status().isOk());

        verify(travelsUseCases).deleteTravelById("travel-1");
    }

}