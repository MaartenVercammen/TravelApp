package dev.emvee.travelmt.core.usecase.travel;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.port.out.TravelPersistencePort;
import dev.emvee.travelmt.testutil.TravelTestUtil;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class TravelsServiceTest {

    @Test
    void returnsAllTravelsFromPersistence() {
        List<Travel> travels = List.of(TravelTestUtil.travel().build());
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.findAll()).thenReturn(travels);
        TravelsService service = new TravelsService(persistence);

        assertEquals(travels, service.getAllTravels());
        verify(persistence).findAll();
    }

    @Test
    void createsTravelInPersistence() {
        Travel travel = TravelTestUtil.travel().build();
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.save(travel)).thenReturn(travel);
        TravelsService service = new TravelsService(persistence);

        assertEquals(travel, service.createTravel(travel));
        verify(persistence).save(travel);
    }

    @Test
    void returnsTravelById() {
        Travel travel = TravelTestUtil.travel().build();
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.findById(travel.getId())).thenReturn(Optional.of(travel));
        TravelsService service = new TravelsService(persistence);

        assertEquals(travel, service.getTravelById(travel.getId()));
        verify(persistence).findById(travel.getId());
    }

    @Test
    void rejectsGettingAMissingTravel() {
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.findById("missing")).thenReturn(Optional.empty());
        TravelsService service = new TravelsService(persistence);

        assertThrows(NoSuchElementException.class, () -> service.getTravelById("missing"));
    }

    @Test
    void deletesTravelByIdFromPersistence() {
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        TravelsService service = new TravelsService(persistence);

        service.deleteTravelById("travel-1");

        verify(persistence).deleteById("travel-1");
    }

    @Test
    void updatesAnExistingTravel() {
        Travel existingTravel = TravelTestUtil.travel().build();
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.findById(existingTravel.getId())).thenReturn(Optional.of(existingTravel));
        TravelsService service = new TravelsService(persistence);

        Travel updatedTravel = TravelTestUtil.travel()
                .id("travel-1")
                .name("A new name")
                .build();

        service.updateTravel(updatedTravel);

        verify(persistence).save(updatedTravel);
    }

    @Test
    void rejectsUpdatingAMissingTravel() {
        TravelPersistencePort persistence = mock(TravelPersistencePort.class);
        when(persistence.findById("missing")).thenReturn(Optional.empty());
        TravelsService service = new TravelsService(persistence);
        Travel travel = TravelTestUtil.travel().id("missing").build();

        assertThrows(NoSuchElementException.class, () -> service.updateTravel(travel));
        verify(persistence, never()).save(travel);
    }
}