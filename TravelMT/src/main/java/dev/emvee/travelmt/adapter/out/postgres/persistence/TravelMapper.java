package dev.emvee.travelmt.adapter.out.postgres.persistence;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class TravelMapper {

    public Travel mapDbToDomain(TravelEntity entity) {
        return Travel.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .location(entity.getLocation())
                .startDate(entity.getStartDate())
                .endDate(entity.getEndDate())
                .build();
    }

    public TravelEntity mapDomainToDb(Travel travel) {
        var entity = new TravelEntity();
        entity.setId(travel.getId() == null ? UUID.randomUUID().toString() : travel.getId());
        entity.setName(travel.getName());
        entity.setDescription(travel.getDescription());
        entity.setLocation(travel.getLocation());
        entity.setStartDate(travel.getStartDate());
        entity.setEndDate(travel.getEndDate());
        return entity;
    }
}