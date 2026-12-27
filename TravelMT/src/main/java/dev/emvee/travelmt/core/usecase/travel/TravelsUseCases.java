package dev.emvee.travelmt.core.usecase.travel;

import dev.emvee.travelmt.core.domain.travel.model.Travel;

import java.util.List;

public interface TravelsUseCases {
    List<Travel> getAllTravels();

    Travel createTravel(Travel travel);

    Travel getTravelById(String id);

    void deleteTravelById(String id);

    void updateTravel(Travel travel);
}
