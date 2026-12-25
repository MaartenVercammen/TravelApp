package dev.emvee.travelmt.adapter.out.postgres.persistence;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "travels")
@Getter
@Setter
@NoArgsConstructor
public class TravelEntity {

    @Id
    private String id;

    private String name;

    private String description;

    private String location;

    private LocalDate startDate;

    private LocalDate endDate;
}