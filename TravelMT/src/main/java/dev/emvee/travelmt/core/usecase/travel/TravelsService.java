package dev.emvee.travelmt.core.usecase.travel;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.port.out.TravelPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
@RequiredArgsConstructor
public class TravelsService implements TravelsUseCases {

    private final TravelPersistencePort travelPersistencePort;

    @Override
    public List<Travel> getAllTravels() {
        return this.travelPersistencePort.findAll();
    }

    @Override
    public Travel createTravel(Travel travel) {
        return this.travelPersistencePort.save(travel);
    }

    @Override
    public Travel getTravelById(String id) {
        return this.travelPersistencePort.findById(id).orElseThrow();
    }

    @Override
    public void deleteTravelById(String id) {
        this.travelPersistencePort.deleteById(id);
    }

    @Override
    public void updateTravel(Travel travel) {
        if (this.travelPersistencePort.findById(travel.getId()).isPresent()) {
            throw new NoSuchElementException();
        }
        this.travelPersistencePort.save(travel);
    }
}