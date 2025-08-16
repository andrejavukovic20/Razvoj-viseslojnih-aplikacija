import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import {MatGridListModule} from '@angular/material/grid-list';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatTableModule } from '@angular/material/table';
import { HttpClientModule } from '@angular/common/http';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatSnackBarModule} from  '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {FormsModule} from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import {MatOptionModule} from '@angular/material/core';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';

import {BrowserAnimationsModule} from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';  //prikaz sadrzaja stranice
import { AppComponent } from './app.component';
import { AuthorComponent } from './components/core/author/author.component';
import { HomeComponent } from './components/core/home/home.component';
import { AboutComponent } from './components/core/about/about.component';
import { ProizvodComponent } from './components/model/proizvod/proizvod.component';
import { ProizvodjacComponent } from './components/model/proizvodjac/proizvodjac.component';
import { RacunComponent } from './components/model/racun/racun.component';
import { StavkaRacunComponent } from './components/model/stavka-racun/stavka-racun.component';
import { StavkaDialogComponent } from './components/dialogs/stavka-dialog/stavka-dialog.component';
import { RacunDialogComponent } from './components/dialogs/racun-dialog/racun-dialog.component';
import { ProizvodDialogComponent } from './components/dialogs/proizvod-dialog/proizvod-dialog.component';
import { StavkaRacunDialogComponent } from './components/dialogs/stavka-racun-dialog/stavka-racun-dialog.component';


//deklarator ng modula
//u okviru jendog modula mozemo da imamo neogranicen br komponenti, organiyaciona jed u angulra framw
//
@NgModule({
  //stavljamo sve komponente koje pripadaju app modulu
  declarations: [
    AppComponent,
    AuthorComponent,
    HomeComponent,
    AboutComponent,
    ProizvodComponent,
    ProizvodjacComponent,
    RacunComponent,
    StavkaRacunComponent,
    StavkaDialogComponent,
    RacunDialogComponent,
    ProizvodDialogComponent,
    StavkaRacunDialogComponent
    

  ],
  //u okviru jedne komp zelimo da koristimo funkcionalnost druge kompo, 
  //moramo da importujemo modul u okviru kojeg se ta komponenta nalazi
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatGridListModule,
    MatExpansionModule,
    BrowserAnimationsModule,
    MatTableModule,
    HttpClientModule,
    MatToolbarModule,
    MatSnackBarModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatSelectModule,
    MatOptionModule,
    MatSortModule, 
    MatPaginatorModule



  ],
  //koju klasu zelimo da injektujemo
  providers: [],
  //kada se modul pokrene ove komponente koje se nalaye unutar njega bice povezane
  bootstrap: [AppComponent]
})
export class AppModule { }
