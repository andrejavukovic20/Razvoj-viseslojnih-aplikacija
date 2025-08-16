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
import rva.model.Proizvodjac;
import rva.repository.repositoryProizvodjac;
@CrossOrigin
@RestController
@Api(tags= {"Proizvodjac CRUD operacije"})
public class ProizvodjacController {
	
	@Autowired
	private repositoryProizvodjac proizvodjacRepository;
	
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	@GetMapping("/proizvodjac")
	@ApiOperation(value="Vraca kolekciju svih proizvodjaca iz baze podataka")
	public Collection<Proizvodjac> getAllProizvodjac() {
		return proizvodjacRepository.findAll();
		
	}
	@GetMapping("/proizvodjac/{id}")
	@ApiOperation(value="Vraca proizvodjaca iz baze podataka ciji je id vrijednost prosljedjena kao path variabla")
	public Proizvodjac getProizvodjacById(@PathVariable Integer id) {
		return proizvodjacRepository.getById(id);
		
	}
	
	@GetMapping("/proizvodjac/naziv/{naziv}")
	@ApiOperation(value="Vraca kolekciju svih proizvodjaca iz baze podataka koji u nazivu sadrze string prosljedjen kao path variabla")
	public Collection<Proizvodjac> getProizvodjacByNaziv(@PathVariable String naziv){
		return proizvodjacRepository.findByNazivContainingIgnoreCase(naziv);
	}
	
	@PostMapping("/proizvodjac")
	@ApiOperation(value="Upisuje proizvodjaca u bazu podataka")
	public ResponseEntity<Proizvodjac> createProizvodjac(@RequestBody Proizvodjac proizvodjac){
		if(!proizvodjacRepository.existsById(proizvodjac.getId())) {
			Proizvodjac temp = proizvodjacRepository.save(proizvodjac);
			return new ResponseEntity<Proizvodjac>(temp, HttpStatus.CREATED);
		}else {
			return new ResponseEntity<Proizvodjac>(HttpStatus.CONFLICT);
		}
		
	}
	@PutMapping("/proizvodjac")
	@ApiOperation(value="Modifikuje postojecg proizvodjaca u bazi podataka")
	public ResponseEntity<Proizvodjac> updateProizvodjac(@RequestBody Proizvodjac proizvodjac){
		if(proizvodjacRepository.existsById(proizvodjac.getId())) {
			proizvodjacRepository.save(proizvodjac);
			return new ResponseEntity<Proizvodjac>(HttpStatus.OK);
		}else {
			return new ResponseEntity<Proizvodjac>(HttpStatus.NOT_FOUND);
		}
	}
	
	@DeleteMapping("/proizvodjac/{id}")
	@ApiOperation(value="Brise proizvodjaca iz baze podataka koji ciji je id vrijednost prosljedjena kao path varijabla ")
	public ResponseEntity<Proizvodjac> deleteProizvodjac(@PathVariable int id){
		if(proizvodjacRepository.existsById(id)) {
			if(id == -100) {
				proizvodjacRepository.deleteById(id);
				jdbcTemplate.execute("INSERT INTO proizvodjac(\"id\", \"naziv\",\"adresa\", \"kontakt\")"
						+ "VALUES(-100,'Test adresa','Test kontakt','Test naziv') ");
				return new ResponseEntity<Proizvodjac>(HttpStatus.OK);
				
			}else {
				proizvodjacRepository.deleteById(id);
				return new ResponseEntity<Proizvodjac>(HttpStatus.OK);
			}
		}else {
			return new ResponseEntity<Proizvodjac>(HttpStatus.NOT_FOUND);

		}
	}
}
