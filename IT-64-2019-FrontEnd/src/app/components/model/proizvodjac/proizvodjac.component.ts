import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { Proizvodjac } from 'src/app/models/proizvodjac';
import { ProizvodjacService } from 'src/app/services/proizvodjac.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { StavkaDialogComponent } from '../../dialogs/stavka-dialog/stavka-dialog.component';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';


@Component({
  selector: 'app-proizvodjac',
  templateUrl: './proizvodjac.component.html',
  styleUrls: ['./proizvodjac.component.css']
})
export class ProizvodjacComponent implements OnInit, OnDestroy {

  dataSource !: MatTableDataSource<Proizvodjac>;
  displayedColumns =['id', 'adresa', 'kontakt', 'naziv', 'actions']
  subscription!: Subscription;

  //posmatra sadrzaj html te komponente i predrazuje sadrzaj po mat sort
  @ViewChild(MatSort, {static:false}) sort!: MatSort;
  @ViewChild(MatPaginator, {static:false}) paginator !:MatPaginator;

  constructor(private proizvodjacService: ProizvodjacService,
      private dialog: MatDialog) { }


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  ngOnInit(): void {
    this.loadData();
  }

  public loadData(){
    this.subscription=this.proizvodjacService.getAllProizvodjac()
    .subscribe(data => {this.dataSource = new MatTableDataSource(data)
      this.dataSource.sort = this.sort
      this.dataSource.paginator = this.paginator
    }),

    (error: Error) => {console.log(error.name + " " + error.message)}
  }

  public openDialog(flag: number, id?: number, adresa?: string, kontakt?: string, naziv?: string){
    const dialogRef = this.dialog.open(StavkaDialogComponent, {data:{id, adresa, kontakt, naziv}});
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
