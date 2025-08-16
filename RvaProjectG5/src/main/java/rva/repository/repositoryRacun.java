package rva.repository;

import java.util.Collection;

import org.springframework.data.jpa.repository.JpaRepository;

import rva.model.Racun;

public interface repositoryRacun extends JpaRepository<Racun, Integer> {

	Collection<Racun> findByNacinPlacanjaContainingIgnoreCase(String nacinPlacanja);
}
