package dev.emvee.travelmt;

import org.springframework.boot.SpringApplication;

public class TestTravelMtApplication {

    public static void main(String[] args) {
        SpringApplication.from(TravelMtApplication::main).with(TestcontainersConfiguration.class).run(args);
    }

}
