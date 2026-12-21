package dev.emvee.travelmt.core.port.out;

import dev.emvee.travelmt.core.domain.travel.model.Travel;

import java.util.List;
import java.util.Optional;

public interface TravelPersistencePort {

    List<Travel> findAll();

    Optional<Travel> findById(String id);

    Travel save(Travel travel);

    void deleteById(String id);
}