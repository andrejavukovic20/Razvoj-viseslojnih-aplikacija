import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Racun } from 'src/app/models/racun';
import { RacunService } from 'src/app/services/racun.service';


@Component({
  selector: 'app-racun-dialog',
  templateUrl: './racun-dialog.component.html',
  styleUrls: ['./racun-dialog.component.css']
})
export class RacunDialogComponent implements OnInit {

  flag!: number;

  constructor(public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<RacunDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Racun,
    public racunService: RacunService) { }

  ngOnInit(): void {
  }
  
  public add(){
    this.racunService.addRacun(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste dodali novi racun: " + data.nacinPlacanja, "U redu", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska!", "U redu.", {duration:3500})
    }

  }
  public update(){
    this.racunService.updateRacun(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste azurirali racun: " + data.nacinPlacanja, "U redu.", {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska!", "U redu.", {duration:3500})
    }
  }
  public delete(){
    this.racunService.deleteRacun(this.data.id).subscribe
    (()=> {
      this.snackBar.open("Uspjesno ste obrisali racun: " , "U redu.", {duration: 3500})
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
