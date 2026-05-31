import db from '../database/db_connect.js'

export const findAll = () => db('SELECT * FROM Personajes;')

export const findById = (cod_p) => db('SELECT * FROM Personajes WHERE cod_p = $1;', [cod_p])

export const create = ({ cod_p, nom_P, clase, nivel }) =>
  db('INSERT INTO Personajes (cod_p, nom_P, clase, nivel) VALUES ($1, $2, $3, $4) RETURNING *;', [cod_p, nom_P, clase, nivel])

export const updateById = (cod_p, nom_P, clase, nivel) =>
  db('UPDATE Personajes SET nom_P = $2, clase = $3, nivel = $4 WHERE cod_p = $1 RETURNING *;', [cod_p, nom_P, clase, nivel])

export const deleteById = (cod_p) => db('DELETE FROM Personajes WHERE cod_p = $1 RETURNING *;', [cod_p])
