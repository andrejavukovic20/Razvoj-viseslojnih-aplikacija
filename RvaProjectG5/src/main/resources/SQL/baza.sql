drop table if exists proizvodjac cascade;
drop table if exists proizvod cascade;
drop table if exists racun cascade;
drop table if exists stavka_racun cascade;

create table proizvodjac(
id integer primary key,
naziv varchar(20),
adresa varchar(50),
kontakt varchar(10)
);

create table racun(
id integer primary key,
datum varchar,
nacin_placanja varchar(10)
);

create table proizvod (
id integer primary key,
naziv varchar(20),
proizvodjac integer not null,
  constraint fk_proizvod_proizvodjac foreign key(proizvodjac) references proizvodjac(id)
);


create table stavka_racun(
    id integer primary key,
    redni_broj integer,
    kolona numeric,
    jedinica_mere varchar(10),
    cena numeric,
    racun integer not null,
    proizvod integer not null,
    constraint fk_stavka_racuna_racun foreign key(racun) references racun(id),
    constraint fk_stavka_racuna_proizvod foreign key(proizvod) references proizvod(id)
);

create index idx_proizvodjac_pk on proizvodjac(id);
create index idx_proizvod_pk on proizvod(id);
create index idx_racun_pk on racun(id);
create index idx_stavka_racun_pk on stavka_racun(id);

create index idx_proizvod_fk_proizvodjac on proizvod(proizvodjac);
create index idx_rac_fk_stavka_racun on stavka_racun(racun);
create index idx_pro_fk_stavka_racun on stavka_racun(proizvod);

drop sequence if exists proizvodjac_id_seq;
create sequence proizvodjac_id_seq
minvalue 0
start with 1;

drop sequence if exists proizvod_id_seq;
create sequence proizvod_id_seq
minvalue 0
start with 1;

drop sequence if exists racun_id_seq;
create sequence racun_id_seq
minvalue 0
start with 1;

drop sequence if exists stavka_racun_id_seq;
create sequence stavka_racun_id_seq
minvalue 0
start with 1;