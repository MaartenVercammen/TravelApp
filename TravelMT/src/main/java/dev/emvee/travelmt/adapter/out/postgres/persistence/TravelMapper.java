package dev.emvee.travelmt.adapter.out.postgres.persistence;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TravelMapper {

    Travel mapDbToDomain(TravelEntity entity);

    @Mapping(target = "id", defaultExpression = "java(java.util.UUID.randomUUID().toString())")
    TravelEntity mapDomainToDb(Travel travel);
}