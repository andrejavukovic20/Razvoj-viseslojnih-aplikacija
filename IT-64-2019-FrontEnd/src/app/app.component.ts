import { Component } from '@angular/core';

//Komponenta se vezuje za prikaz
@Component({
  selector: 'app-root', //prikaz sadrzaja komponente unutar druge komponente, referenca u nekom drugom html fajlu
  templateUrl: './app.component.html', //ukazuje na html fajl
  styleUrls: ['./app.component.css'] //ukazuje na css fajl, ukazuje na koji ce css fajl da referencira
})
export class AppComponent {
  title = 'IT-64-2019-FrontEnd';
}
