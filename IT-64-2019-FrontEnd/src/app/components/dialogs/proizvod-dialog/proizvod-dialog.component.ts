import { ThisReceiver } from '@angular/compiler';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Proizvod } from 'src/app/models/proizvod';
import { ProizvodService } from 'src/app/services/proizvod.service';
import { Proizvodjac } from 'src/app/models/proizvodjac';
import { ProizvodjacService } from 'src/app/services/proizvodjac.service';

@Component({
  selector: 'app-proizvod-dialog',
  templateUrl: './proizvod-dialog.component.html',
  styleUrls: ['./proizvod-dialog.component.css']
})
export class ProizvodDialogComponent implements OnInit {

  flag!: number;
  proizvodjaci!: Proizvodjac[];

  constructor(public snackBar: MatSnackBar,
          public dialogRef: MatDialogRef<ProizvodDialogComponent>,
          @Inject(MAT_DIALOG_DATA) public data: Proizvod,
          public proizvodjacServices: ProizvodjacService,
          public proizvodServices: ProizvodService) { }

  
  ngOnInit(): void {
    this.proizvodjacServices.getAllProizvodjac().subscribe(
      result => {
        this.proizvodjaci = result;
      }
    )
  }
  public compare(a:any, b:any){
    return a.id = b.id
  }

  public add(){
    this.proizvodServices.addProizvod(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste dodali novog proizvod: " + data.naziv, "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska", "U redu", {duration:3500})
    }

  }
  public update(){
    this.proizvodServices.updateProizvod(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste azurirali proizvodjaca: " + data.naziv, "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska", "U redu", {duration:3500})
    }
  }
  public delete(){
    this.proizvodServices.deleteProizvod(this.data.id).subscribe
    (()=> {
      this.snackBar.open("Uspjesno ste obrisali proizvodjaca: " , "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska", "U redu", {duration:3500})
    }
  }
  public cancel(){
    this.dialogRef.close();
    this.snackBar.open("Odustali ste od izmjena", "U redu", {duration:3500});

  }

}
