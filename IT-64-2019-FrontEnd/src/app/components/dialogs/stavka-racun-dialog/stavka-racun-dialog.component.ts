import { Component,Inject, OnInit } from '@angular/core';
import { StavkaRacunService } from 'src/app/services/stavka-racun.service';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StavkaRacun } from 'src/app/models/stavka-racun';
import { Racun } from 'src/app/models/racun';
import { RacunService } from 'src/app/services/racun.service';
@Component({
  selector: 'app-stavka-racun-dialog',
  templateUrl: './stavka-racun-dialog.component.html',
  styleUrls: ['./stavka-racun-dialog.component.css']
})
export class StavkaRacunDialogComponent implements OnInit {

  public flag!: number;
  racuni !: Racun[];


  constructor(public snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<StavkaRacunDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: StavkaRacun,
    public racunService: RacunService,
    public stavkaRacunService: StavkaRacunService) { }

  ngOnInit(): void {
    this.racunService.getAllRacun().subscribe(
      result => {
        this.racuni = result;
      }
    )
  }
  public compare(a:any, b:any){
    return a.id = b.id
  }
  
  public add(){
    this.stavkaRacunService.addStavkaRacun(this.data).subscribe
    (data => 
      this.snackBar.open("Uspjesno ste dodali novu stavku racuna: " + data.id, "U redu", 
      {duration: 3500})),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska!", "U redu.", {duration:3500})
    }

  }
  public update(){
    this.stavkaRacunService.updateStavkaRacun(this.data).subscribe
    (data => {
      this.snackBar.open("Uspjesno ste azurirali stavku racuna: " + data.id, "U redu.", 
      {duration: 3500})
    }),
    (error: Error) => {
      console.log(error.name + " " + error.message),
      this.snackBar.open("Dogodila se greska!", "U redu.", {duration:3500})
    }
  }
  public delete(){
    this.stavkaRacunService.deleteStavkaRacun(this.data.id).subscribe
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
