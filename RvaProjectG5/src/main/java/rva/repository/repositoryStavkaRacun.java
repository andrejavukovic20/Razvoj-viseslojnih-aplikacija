package rva.repository;

import java.math.BigDecimal;
import java.util.Collection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import rva.model.Racun;
import rva.model.StavkaRacun;

public interface repositoryStavkaRacun extends JpaRepository<StavkaRacun, Integer> {

	Collection<StavkaRacun> findByRacun(Racun stavka);
	
	Collection<StavkaRacun> findByCenaLessThanOrderById(BigDecimal cena);
	
	
	@Query(value = "Select coalesce(max(redni_broj)+1, 1) from stavka_racun where racun = ?1", nativeQuery = true)
	Integer nextRbr(Integer racunId);
	
}
