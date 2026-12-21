package dev.emvee.travelmt.core.domain.travel.model;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Builder
@Data
public class Travel {

    private String id;
    private String name;
    private String description;
    private String location;
    private LocalDate startDate;
    private LocalDate endDate;

}
