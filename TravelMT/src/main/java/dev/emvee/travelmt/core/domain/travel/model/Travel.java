package dev.emvee.travelmt.core.domain.travel.model;

import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
public class Travel {

    private String id;
    private String name;
    private String description;
    private String location;
    private LocalDate startDate;
    private LocalDate endDate;

}
