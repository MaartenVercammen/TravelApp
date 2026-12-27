package dev.emvee.travelmt.adapter.out.postgres.persistence;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.time.LocalDate;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;

class TravelMapperTest {

    private final TravelMapper travelMapper = Mappers.getMapper(TravelMapper.class);

    @Test
    void mapsBetweenDomainAndEntity() {
        var travel = new Travel();
        travel.setId("travel-id");
        travel.setName("Trip");
        travel.setDescription("A trip");
        travel.setLocation("Paris");
        travel.setStartDate(LocalDate.of(2026, 5, 1));
        travel.setEndDate(LocalDate.of(2026, 5, 7));

        var entity = travelMapper.mapDomainToDb(travel);

        assertEquals("travel-id", entity.getId());
        assertEquals(travel, travelMapper.mapDbToDomain(entity));
    }

    @Test
    void generatesIdWhenDomainTravelHasNoId() {
        var entity = travelMapper.mapDomainToDb(new Travel());

        assertDoesNotThrow(() -> UUID.fromString(entity.getId()));
    }
}