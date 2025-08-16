package rva.repository;

import java.util.Collection;

import org.springframework.data.jpa.repository.JpaRepository;

import rva.model.Proizvod;

public interface repositoryProizvod extends JpaRepository<Proizvod, Integer>{

	Collection<Proizvod> findByNazivContainingIgnoreCase(String naziv);
}
