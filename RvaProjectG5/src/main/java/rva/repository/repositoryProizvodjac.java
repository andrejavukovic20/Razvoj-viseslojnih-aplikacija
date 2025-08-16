package rva.repository;

import java.util.Collection;

import org.springframework.data.jpa.repository.JpaRepository;

import rva.model.Proizvodjac;

public interface repositoryProizvodjac extends JpaRepository<Proizvodjac, Integer>{

	Collection<Proizvodjac> findByNazivContainingIgnoreCase(String naziv);
}
