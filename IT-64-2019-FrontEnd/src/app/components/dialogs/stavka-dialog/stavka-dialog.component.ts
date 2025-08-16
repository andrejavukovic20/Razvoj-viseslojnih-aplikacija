import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Proizvodjac } from 'src/app/models/proizvodjac';
import { ProizvodjacService } from 'src/app/services/proizvodjac.service';


@Component({
  selector: 'app-stavka-dialog',
  templateUrl: './stavka-dialog.component.html',
  styleUrls: ['./stavka-dialog.component.css']
})
export class StavkaDialogComponent implements OnInit {

  flag!: number;

  constructor(public snackBar: MatSnackBar,
          public dialogRef: MatDialogRef<StavkaDialogComponent>,
          @Inject(MAT_DIALOG_DATA) public data: Proizvodjac,
          public proizvodjacService: ProizvodjacService) { }

  ngOnInit(): void {
  }

  public add(){
    this.proizvodjacService.addProizvodjac(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste dodali novog proizvodjaca: " + data.naziv, "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska", "U redu", {duration:3500})
    }

  }
  public update(){
    this.proizvodjacService.updateProizvodjac(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste azurirali proizvodjaca: " + data.naziv, "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska", "U redu", {duration:3500})
    }
  }
  public delete(){
    this.proizvodjacService.deleteProizvodjac(this.data.id).subscribe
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
