-- DROP DATABASE prueba2;
-- DROP TABLE Personajes;
-- DROP TABLE Armas;

CREATE DATABASE prueba2;

\c prueba2;
CREATE TABLE Users (id serial PRIMARY KEY, username varchar(20) NOT NULL UNIQUE, ping varchar(60) NOT NULL);

CREATE TABLE Personajes (cod_p varchar(10) PRIMARY KEY, nom_P varchar(20), clase varchar(20), nivel numeric);

CREATE TABLE Armas (cod_a varchar(10) PRIMARY KEY, nom_A varchar(20) NOT NULL, tipo varchar(20), estd_ataq numeric);