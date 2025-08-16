import { Component,  Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { StavkaRacun } from 'src/app/models/stavka-racun';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { StavkaRacunService } from 'src/app/services/stavka-racun.service';
import { StavkaRacunDialogComponent } from '../../dialogs/stavka-racun-dialog/stavka-racun-dialog.component';
import { Proizvod } from 'src/app/models/proizvod';
import { Racun } from 'src/app/models/racun';

@Component({
  selector: 'app-stavka-racun',
  templateUrl: './stavka-racun.component.html',
  styleUrls: ['./stavka-racun.component.css']
})
export class StavkaRacunComponent implements OnInit, OnChanges {

  displayedColumns =['id','redniBroj', 'kolona', 'jedinicaMere', 'cena','racun','actions']
  dataSource !: MatTableDataSource<StavkaRacun>;
  subscription!: Subscription;
  @Input() selectedProizvodBottom !: Proizvod;

  constructor(private stavkaRacunService: StavkaRacunService,
    private dialog: MatDialog) { }

    ngOnChanges(): void {
      this.loadData();
    }
    ngOnDestroy(): void {
      this.subscription.unsubscribe;
    }
    ngOnInit(): void {
      this.loadData();
    }
  
  
    public loadData(){
      this.subscription=this.stavkaRacunService.getStavkaRacunByRacun(this.selectedProizvodBottom.id)
      .subscribe(data => {this.dataSource = new MatTableDataSource(data)}),
      (error: Error) => {console.log(error.name + " " + error.message)}
      console.log(this.dataSource);
    }
  
    public openDialog(flag: number, id?: number, redniBroj?: number, kolona?: number, jedinicaMere?: string, cena?: number, racun?: Racun){
      const dialogRef = this.dialog.open(StavkaRacunDialogComponent, {data:{id, redniBroj, kolona, jedinicaMere, cena, racun}});
      dialogRef.componentInstance.flag = flag;
      dialogRef.componentInstance.data.proizvod = this.selectedProizvodBottom;
      dialogRef.afterClosed().subscribe
      (result => {
        if(result == 1){
          this.loadData();
        }
      })
  
    }
}
