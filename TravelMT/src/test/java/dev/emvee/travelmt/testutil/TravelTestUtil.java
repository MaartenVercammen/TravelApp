package dev.emvee.travelmt.testutil;

import dev.emvee.travelmt.core.domain.travel.model.Travel;

import java.time.LocalDate;

public final class TravelTestUtil {

    private TravelTestUtil() {
    }

    public static TravelBuilder travel() {
        return new TravelBuilder();
    }

    public static final class TravelBuilder {

        private String id = "travel-1";
        private String name = "Paris trip";
        private String description = "A trip to Paris";
        private String location = "Paris";
        private LocalDate startDate = LocalDate.of(2026, 5, 1);
        private LocalDate endDate = LocalDate.of(2026, 5, 7);

        private TravelBuilder() {
        }

        public TravelBuilder id(String id) {
            this.id = id;
            return this;
        }

        public TravelBuilder name(String name) {
            this.name = name;
            return this;
        }

        public TravelBuilder description(String description) {
            this.description = description;
            return this;
        }

        public TravelBuilder location(String location) {
            this.location = location;
            return this;
        }

        public TravelBuilder startDate(LocalDate startDate) {
            this.startDate = startDate;
            return this;
        }

        public TravelBuilder endDate(LocalDate endDate) {
            this.endDate = endDate;
            return this;
        }

        public Travel build() {
            Travel travel = new Travel();
            travel.setId(id);
            travel.setName(name);
            travel.setDescription(description);
            travel.setLocation(location);
            travel.setStartDate(startDate);
            travel.setEndDate(endDate);
            return travel;
        }
    }
}