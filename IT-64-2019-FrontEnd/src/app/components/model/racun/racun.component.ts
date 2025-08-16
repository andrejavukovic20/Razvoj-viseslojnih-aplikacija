import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { Racun } from 'src/app/models/racun';
import { RacunService } from 'src/app/services/racun.service';
import { RacunDialogComponent } from '../../dialogs/racun-dialog/racun-dialog.component';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-racun',
  templateUrl: './racun.component.html',
  styleUrls: ['./racun.component.css']
})
export class RacunComponent implements OnInit, OnDestroy {

  dataSource !: MatTableDataSource<Racun>;
  displayedColumns =['id', 'datum', 'nacinPlacanja', 'actions']
  subscription!: Subscription;

  @ViewChild(MatSort, {static:false}) sort!: MatSort;
  @ViewChild(MatPaginator, {static:false}) paginator !:MatPaginator;

  constructor(private racunServices: RacunService,
    private dialog: MatDialog) { }

  ngOnDestroy(): void {
      this.subscription.unsubscribe();
  }

  ngOnInit(): void {
     this.loadData();
  }

  public loadData(){
    this.subscription=this.racunServices.getAllRacun()
    .subscribe(data => {this.dataSource = new MatTableDataSource(data)
      this.dataSource.sort = this.sort
      this.dataSource.paginator = this.paginator
    }),
    (error: Error) => {console.log(error.name + " " + error.message)}
  }
  public openDialog(flag: number, id?: number, datum?: Date, nacinPlacanja?: string){
    const dialogRef = this.dialog.open(RacunDialogComponent, {data:{id, datum, nacinPlacanja}});
    dialogRef.componentInstance.flag = flag;
    dialogRef.afterClosed().subscribe
    (result => {
      if(result == 1){
        this.loadData();
      }
    })

  }
  public applyFilter(filter:any){
    filter = filter.target.value;
    filter = filter.trim();
    filter = filter.toLocaleLowerCase();
    this.dataSource.filter = filter;

  }

}
