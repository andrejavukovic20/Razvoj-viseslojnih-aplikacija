package rva.model;

import java.io.Serializable;
import javax.persistence.*;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.util.List;


/**
 * The persistent class for the racun database table.
 * 
 */
@Entity
@NamedQuery(name="Racun.findAll", query="SELECT r FROM Racun r")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Racun implements Serializable {
	private static final long serialVersionUID = 1L;

	@Id
	@SequenceGenerator(name="RACUN_ID_GENERATOR", sequenceName="RACUN_ID_SEQ", allocationSize =1)
	@GeneratedValue(strategy=GenerationType.SEQUENCE, generator="RACUN_ID_GENERATOR")
	private Integer id;

	private String datum;

	@Column(name="nacin_placanja")
	private String nacinPlacanja;

	//bi-directional many-to-one association to StavkaRacun
	@OneToMany(mappedBy="racun", cascade = {CascadeType.DETACH, CascadeType.REMOVE})
	@JsonIgnore
	private List<StavkaRacun> stavkaRacuns;

	public Racun() {
	}

	public Integer getId() {
		return this.id;
	}

	public void setId(Integer id) {
		this.id = id;
	}

	public String getDatum() {
		return this.datum;
	}

	public void setDatum(String datum) {
		this.datum = datum;
	}

	public String getNacinPlacanja() {
		return this.nacinPlacanja;
	}

	public void setNacinPlacanja(String nacinPlacanja) {
		this.nacinPlacanja = nacinPlacanja;
	}

	public List<StavkaRacun> getStavkaRacuns() {
		return this.stavkaRacuns;
	}

	public void setStavkaRacuns(List<StavkaRacun> stavkaRacuns) {
		this.stavkaRacuns = stavkaRacuns;
	}

	public StavkaRacun addStavkaRacun(StavkaRacun stavkaRacun) {
		getStavkaRacuns().add(stavkaRacun);
		stavkaRacun.setRacun(this);

		return stavkaRacun;
	}

	public StavkaRacun removeStavkaRacun(StavkaRacun stavkaRacun) {
		getStavkaRacuns().remove(stavkaRacun);
		stavkaRacun.setRacun(null);

		return stavkaRacun;
	}

}