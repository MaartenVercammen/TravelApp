package dev.emvee.travelmt.adapter.out.postgres.persistence;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.testutil.TravelTestUtil;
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
        Travel travel = TravelTestUtil.travel()
                .id("travel-id")
                .name("Trip")
                .description("A trip")
                .startDate(LocalDate.of(2026, 5, 1))
                .endDate(LocalDate.of(2026, 5, 7))
                .build();

        TravelEntity entity = travelMapper.mapDomainToDb(travel);

        assertEquals("travel-id", entity.getId());
        assertEquals(travel, travelMapper.mapDbToDomain(entity));
    }

    @Test
    void generatesIdWhenDomainTravelHasNoId() {
        TravelEntity entity = travelMapper.mapDomainToDb(TravelTestUtil.travel().id(null).build());

        assertDoesNotThrow(() -> UUID.fromString(entity.getId()));
    }
}