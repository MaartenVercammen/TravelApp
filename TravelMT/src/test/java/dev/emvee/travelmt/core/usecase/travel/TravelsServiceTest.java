package dev.emvee.travelmt.core.usecase.travel;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.port.out.TravelPersistencePort;
import org.junit.jupiter.api.Test;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class TravelsServiceTest {

    @Test
    void updatesAnExistingTravel() {
        var existingTravel = new Travel();
        existingTravel.setId("travel-1");
        var persistence = new InMemoryTravelPersistence();
        persistence.travels.put(existingTravel.getId(), existingTravel);
        var service = new TravelsService(persistence);

        var updatedTravel = new Travel();
        updatedTravel.setId("travel-1");
        updatedTravel.setName("A new name");

        service.updateTravel(updatedTravel);

        assertEquals(updatedTravel, persistence.travels.get("travel-1"));
    }

    @Test
    void rejectsUpdatingAMissingTravel() {
        var service = new TravelsService(new InMemoryTravelPersistence());
        var travel = new Travel();
        travel.setId("missing");

        assertThrows(NoSuchElementException.class, () -> service.updateTravel(travel));
    }

    private static class InMemoryTravelPersistence implements TravelPersistencePort {
        private final Map<String, Travel> travels = new HashMap<>();

        @Override
        public List<Travel> findAll() {
            return List.copyOf(travels.values());
        }

        @Override
        public Optional<Travel> findById(String id) {
            return Optional.ofNullable(travels.get(id));
        }

        @Override
        public Travel save(Travel travel) {
            travels.put(travel.getId(), travel);
            return travel;
        }

        @Override
        public void deleteById(String id) {
            travels.remove(id);
        }
    }
}