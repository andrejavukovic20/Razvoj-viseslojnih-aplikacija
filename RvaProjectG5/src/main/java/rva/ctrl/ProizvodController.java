package rva.ctrl;


import java.util.Collection;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import rva.model.Proizvod;
import rva.repository.repositoryProizvod;
@CrossOrigin
@RestController
@Api(tags= {"Proizvod CRUD operacije"})
public class ProizvodController {
	@Autowired
	private repositoryProizvod proizvodRepository;
	
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	@GetMapping("/proizvod")
	@ApiOperation(value="Vraca kolekciju svih proizvoda iz baze podataka")
	public Collection<Proizvod> getAllProizvod() {
		return proizvodRepository.findAll();
		
	}
	@GetMapping("/proizvod/{id}")
	@ApiOperation(value="Vraca proizvoda iz baze podataka ciji je id vrijednost prosljedjena kao path variabla")
	public Proizvod getProizvodById(@PathVariable Integer id) {
		return proizvodRepository.getById(id);
		
	}
	@GetMapping("/proizvod/naziv/{naziv}")
	@ApiOperation(value="Vraca kolekciju svih proizvoda iz baze podataka koji u nazivu sadrze string prosljedjen kao path variabla")
	public Collection<Proizvod> getProizvodByNaziv(@PathVariable String naziv) {
		return proizvodRepository.findByNazivContainingIgnoreCase(naziv);
	}
	
	@PostMapping("/proizvod")
	@ApiOperation(value="Upisuje proizvod u bazu podataka")
	public ResponseEntity<Proizvod> createProizvod(@RequestBody Proizvod proizvod){
		if(!proizvodRepository.existsById(proizvod.getId())) {
			Proizvod temp = proizvodRepository.save(proizvod);
			return new ResponseEntity<Proizvod>(temp, HttpStatus.CREATED);
		}else {
			return new ResponseEntity<Proizvod>(HttpStatus.CONFLICT);
		}
	}
	@PutMapping("/proizvod")
	@ApiOperation(value="Modifikuje postojeci proizvod u bazi podataka")
	public ResponseEntity<Proizvod> updateProizvod(@RequestBody Proizvod proizvod){
		if(proizvodRepository.existsById(proizvod.getId())) {
			proizvodRepository.save(proizvod);
			return new ResponseEntity<Proizvod>(HttpStatus.OK);
		}else {
			return new ResponseEntity<Proizvod>(HttpStatus.NOT_FOUND);
		}
	}
	@DeleteMapping("/proizvod/{id}")
	@ApiOperation(value="Brise proizvod iz baze podataka koji ciji je id vrijednost prosljedjena kao path varijabla ")
	public ResponseEntity<Proizvod> deleteProizvod(@PathVariable int id){
		if(proizvodRepository.existsById(id)) {
			if(id == -100) {
				proizvodRepository.deleteById(id);
				jdbcTemplate.execute("insert into proizvod(\"id\", \"naziv\", \"proizvodjac\")" 
						+ " VALUES(-100, 'Test naziv', 1)");
				return new ResponseEntity<Proizvod>(HttpStatus.OK);
				
			}else {
				jdbcTemplate.execute("delete from stavka_racun where proizvod = " + id);
				proizvodRepository.deleteById(id);
				return new ResponseEntity<Proizvod>(HttpStatus.OK);
			}
		}else {
			return new ResponseEntity<Proizvod>(HttpStatus.NOT_FOUND);
		}
	}

}
