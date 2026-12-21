package dev.emvee.travelmt.adapter.out.postgres;

import dev.emvee.travelmt.adapter.out.postgres.persistence.TravelJpaRepository;
import dev.emvee.travelmt.adapter.out.postgres.persistence.TravelMapper;
import dev.emvee.travelmt.core.domain.travel.model.Travel;
import dev.emvee.travelmt.core.port.out.TravelPersistencePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class PostgresTravelPersistenceAdapter implements TravelPersistencePort {

    private final TravelJpaRepository travelJpaRepository;
    private final TravelMapper travelMapper;

    @Override
    public List<Travel> findAll() {
        return travelJpaRepository.findAll().stream().map(this.travelMapper::mapDbToDomain).toList();
    }

    @Override
    public Optional<Travel> findById(String id) {
        return travelJpaRepository.findById(id).map(this.travelMapper::mapDbToDomain);
    }

    @Override
    public Travel save(Travel travel) {
        return travelMapper.mapDbToDomain(this.travelJpaRepository.save(this.travelMapper.mapDomainToDb(travel)));
    }

    @Override
    public void deleteById(String id) {
        this.travelJpaRepository.deleteById(id);
    }
}