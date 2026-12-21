package dev.emvee.travelmt.adapter.in.rest;

import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.usecase.travel.TravelsUseCases;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/travels")
@RequiredArgsConstructor
public class TravelsController {

    private final TravelsUseCases travelsUseCases;

    @GetMapping
    public List<Travel> getAllTravels() {
        return travelsUseCases.getAllTravels();
    }

    @PostMapping
    public Travel createTravel(@RequestBody Travel travel) {
        return travelsUseCases.createTravel(travel);
    }

    @GetMapping("/{id}")
    public Travel getTravelById(@PathVariable String id) {
        return travelsUseCases.getTravelById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteTravelById(@PathVariable String id) {
        travelsUseCases.deleteTravelById(id);
    }

    @PutMapping
    public void updateTravel(@RequestBody Travel travel) {
        travelsUseCases.updateTravel(travel);
    }
}