package rva.ctrl;

import java.math.BigDecimal;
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
import rva.model.Racun;
import rva.model.StavkaRacun;
import rva.repository.repositoryRacun;
import rva.repository.repositoryStavkaRacun;
@CrossOrigin
@RestController
@Api(tags= {"StavkaRacun CRUD operacije"})
public class StavkaRacunController {
	

	@Autowired
	private repositoryStavkaRacun stavkaRacunRepository;
	
	@Autowired
	private repositoryRacun racunRepository;
	
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	@GetMapping("/stavkaRacun")
	@ApiOperation(value="Vraca kolekciju svih stavki iz baze podataka")
	public Collection<StavkaRacun> getAllStavkaRacun() {
		return stavkaRacunRepository.findAll();
		
	}
	@GetMapping("/stavkaRacun/{id}")
	@ApiOperation(value="Vraca stavku iz baze podataka ciji je id vrijednost prosljedjena kao path variabla")
	public StavkaRacun getStavkaRacunById(@PathVariable int id) {
		return stavkaRacunRepository.getById(id);
		
	}
	
	@GetMapping("/stavkaRacun/forRacun/{id}")
	public Collection<StavkaRacun> getStavkeByRacun(@PathVariable int id){
		Racun temp = racunRepository.getById(id);
		return stavkaRacunRepository.findByRacun(temp);
	}
	
	
	@GetMapping("/stavkaRacun/cena/{cena}")
	@ApiOperation(value="Vraca kolekciju svih stavki iz baze podataka koji imaju istu cijenu")
	public Collection<StavkaRacun> getStavkeByCenaLessThan(@PathVariable BigDecimal cena){
		return stavkaRacunRepository.findByCenaLessThanOrderById(cena);
		
	}
	
	@PostMapping("/stavkaRacun")
	@ApiOperation(value="Upisuje stavku racuna u bazu podataka")
	public ResponseEntity<StavkaRacun> createStavka(@RequestBody StavkaRacun stavka){
		if(stavkaRacunRepository.existsById(stavka.getId())) {
			return new ResponseEntity <StavkaRacun>(HttpStatus.CONFLICT);
		}else {
			stavka.setRedniBroj(stavkaRacunRepository.nextRbr(stavka.getRacun().getId()));
			StavkaRacun temp =stavkaRacunRepository.save(stavka);
			return new ResponseEntity<StavkaRacun>(temp, HttpStatus.CREATED);
		}
		
	}
	
	
	@PutMapping("/stavkaRacun")
	@ApiOperation(value="Modifikuje postojecu stavku racuna u bazi podataka")
	public ResponseEntity<StavkaRacun> updateStavka(@RequestBody StavkaRacun racun){
		if(stavkaRacunRepository.existsById(racun.getId())) {
			stavkaRacunRepository.save(racun);
			return new ResponseEntity<StavkaRacun>(HttpStatus.OK);
		}else {
			return new ResponseEntity<StavkaRacun>(HttpStatus.NOT_FOUND);
		}
	}
	
	@DeleteMapping("/stavkaRacun/{id}")
	@ApiOperation(value="Brise stavku racuna iz baze podataka koji ciji je id vrijednost prosljedjena kao path varijabla ")
	public ResponseEntity<StavkaRacun> deleteStavka(@PathVariable int id){
		if(stavkaRacunRepository.existsById(id)) {
			if(id == -100) {
				stavkaRacunRepository.deleteById(id);
				jdbcTemplate.execute("insert into stavka_racun(\"id\",\"redni_broj\", \"kolona\", \"jedinica_mere\", \"cena\", \"racun\", \"proizvod\")" 
				+ "values(-100, '2', '4', 'test_jm', 2212, 1, 3)");
				
				return new ResponseEntity<StavkaRacun>(HttpStatus.OK);
				
			}else {
				stavkaRacunRepository.deleteById(id);
				return new ResponseEntity<StavkaRacun>(HttpStatus.OK);
				
			}							
		
		}else {
			return new ResponseEntity<StavkaRacun>(HttpStatus.NOT_FOUND);
		}
	}
	
	
}
