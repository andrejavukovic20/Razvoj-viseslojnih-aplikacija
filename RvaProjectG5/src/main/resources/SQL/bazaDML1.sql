insert into proizvodjac
values(nextval('proizvodjac_id_seq'), 'MSM', 'Bulevar Oslobodjenja 1', '052222555');
insert into proizvodjac
values(nextval('proizvodjac_id_seq'), 'NNN', 'Trg Mladenaca', '052233555');
insert into proizvodjac
values(nextval('proizvodjac_id_seq'), 'ABAB', 'Dunavska 3', '0534452555');
insert into proizvodjac
values(nextval('proizvodjac_id_seq'), 'FTN', 'Dunavska 34', '0534452555');

insert into racun
values(nextval('racun_id_seq'), to_date('08.03.2022.','dd.mm.yyyy.'), 'kartica');
insert into racun
values(nextval('racun_id_seq'), to_date('08.02.2022.','dd.mm.yyyy.'), 'gotovina');
insert into racun
values(nextval('racun_id_seq'), to_date('03.03.2022.','dd.mm.yyyy.'), 'gotovina');
insert into racun
values(nextval('racun_id_seq'), to_date('01.03.2022.','dd.mm.yyyy.'), 'kartica');


insert into proizvod
values(nextval('proizvod_id_seq'), 'Tastatura', 1);
insert into proizvod
values(nextval('proizvod_id_seq'), 'Mis',2);
insert into proizvod
values(nextval('proizvod_id_seq'), 'Monitor', 1);
insert into proizvod
values(nextval('proizvod_id_seq'), 'Slusalice', 2);


insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '1', '5', 'komad', '12200', 1, 3);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '2', '15', 'komad', '2222200', 2,4);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '3', '2', 'komad', '2200', 3, 2);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '4', '6', 'komad', '212121',4, 1);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '5', '1', 'komad', '1200', 1, 3);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '6', '10', 'komad', '505050', 2, 2);
insert into stavka_racun
values(nextval('stavka_racun_id_seq'), '7', '34', 'komad', '43232', 3, 4);


insert into proizvod(id, naziv, proizvodjac)
values(-100, 'test_naziv', 1);

insert into proizvodjac(id, naziv, adresa, kontakt)
values(-100, 'test_naz', 'test_adr', 'test_kon');

insert into racun(id, datum, nacin_placanja)
values(-100, to_date('08.04.2023.','dd.mm.yyyy.'), 'kes');

insert into stavka_racun(id, redni_broj, kolona, jedinica_mere, cena, racun, proizvod)
values(-100, '2', '4', 'test_jm', 2212, 1, 3);