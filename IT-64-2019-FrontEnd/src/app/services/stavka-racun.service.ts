import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StavkaRacun } from '../models/stavka-racun';
import { STAVKA_RACUN_URI } from '../constants';
import {STAVKA_ZA_RACUN} from '../constants';


@Injectable({
  providedIn: 'root'
})
export class StavkaRacunService {

  constructor(private httpClient: HttpClient) { }

  public getStavkaRacunByRacun(idRacuna: number): Observable<any>{
    return this.httpClient.get(`${STAVKA_ZA_RACUN}/${idRacuna}`)
  }

  public addStavkaRacun(stavkaRacun : StavkaRacun): Observable<any> {
    stavkaRacun.id = 100000;
    return this.httpClient.post(`${STAVKA_RACUN_URI}`, stavkaRacun);
  }

  public updateStavkaRacun(stavkaRacun : StavkaRacun): Observable<any> {
    return this.httpClient.put(`${STAVKA_RACUN_URI}`, stavkaRacun);
  }

  public deleteStavkaRacun(id: number): Observable<any>{
    return this.httpClient.delete(`${STAVKA_RACUN_URI}/${id}`);
  }
}



