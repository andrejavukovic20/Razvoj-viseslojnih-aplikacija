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
import rva.model.Racun;
import rva.repository.repositoryRacun;
@CrossOrigin
@RestController
@Api(tags= {"Racun CRUD operacije"})
public class RacunController {

	@Autowired
	private repositoryRacun racunRepository;
	
	@Autowired
	private JdbcTemplate jdbcTemplate;
	
	@GetMapping("/racun")
	@ApiOperation(value="Vraca kolekciju svih racuna iz baze podataka")
	public Collection<Racun> getAllRacun() {
		return racunRepository.findAll();
		
	}
	@GetMapping("/racun/{id}")
	@ApiOperation(value="Vraca racun iz baze podataka ciji je id vrijednost prosljedjena kao path variabla")
	public Racun getRacunById(@PathVariable Integer id) {
		return racunRepository.getById(id);
		
	}
	@GetMapping("/racun/nacinPlacanja/{nacinPlacanja}")
	@ApiOperation(value="Vraca kolekciju svih racuna iz baze podataka koji u nacinu placanja sadrze string prosljedjen kao path variabla")
	public Collection<Racun> getRacunByNacin(@PathVariable String nacinPlacanja){
		return racunRepository.findByNacinPlacanjaContainingIgnoreCase(nacinPlacanja);
	}
	@PostMapping("/racun")
	@ApiOperation(value="Upisuje racun u bazu podataka")
	public ResponseEntity<Racun> createRacun(@RequestBody Racun racun){
		if(!racunRepository.existsById(racun.getId())) {
			Racun temp = racunRepository.save(racun);
			return new ResponseEntity<Racun>(temp, HttpStatus.CREATED);
		}else {
			return new ResponseEntity<Racun>(HttpStatus.CONFLICT);
		}
	}
	@PutMapping("/racun")
	@ApiOperation(value="Modifikuje postojeci racun u bazi podataka")
	public ResponseEntity<Racun> updateRacun(@RequestBody Racun racun){
		if(racunRepository.existsById(racun.getId())) {
			racunRepository.save(racun);
			return new ResponseEntity<Racun>(HttpStatus.OK);
		}else {
			return new ResponseEntity<Racun>(HttpStatus.NOT_FOUND);
		}
	}
	@DeleteMapping("/racun/{id}")
	@ApiOperation(value="Brise racun iz baze podataka koji ciji je id vrijednost prosljedjena kao path varijabla ")
	public ResponseEntity<Racun> deleteRacun(@PathVariable int id){
		if(racunRepository.existsById(id)) {
			if(id == -100) {
				racunRepository.deleteById(id);
				jdbcTemplate.execute("insert into racun(\"id\",\"datum\", \"nacin_placanja\") values(-100, to_date('10.04.2022' , 'dd.mm.yyyy'),'test_nac')");
				return new ResponseEntity<Racun>(HttpStatus.OK);
			}else {
				jdbcTemplate.execute("delete from stavka_racun where racun = " + id);
				racunRepository.deleteById(id);
				return new ResponseEntity<Racun>(HttpStatus.OK);
			}
		}else {
			return new ResponseEntity<Racun>(HttpStatus.NOT_FOUND);

		}
	}
	
	
	
}
