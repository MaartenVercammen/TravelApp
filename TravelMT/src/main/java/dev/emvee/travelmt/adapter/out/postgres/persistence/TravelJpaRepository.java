package dev.emvee.travelmt.adapter.out.postgres.persistence;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TravelJpaRepository extends JpaRepository<TravelEntity, String> {
}