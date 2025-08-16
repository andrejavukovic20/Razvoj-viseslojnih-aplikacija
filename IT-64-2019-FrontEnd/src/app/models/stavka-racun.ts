import { Proizvod } from './proizvod';
import {Racun} from  './racun';

export class StavkaRacun {
    id!: number;
    redniBroj!: number;
    kolona!: number;
    jedinicaMere!: string;
    cena!: number;
    racun!: Racun;
    proizvod!: Proizvod;

}