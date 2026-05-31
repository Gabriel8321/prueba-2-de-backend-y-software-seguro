import db from '../database/db_connect.js'

export const findAll = () => db('SELECT * FROM Armas;')

export const findById = (cod_a) => db('SELECT * FROM Armas WHERE cod_a = $1;', [cod_a])

export const create = ({ cod_a, nom_A, tipo, estd_ataq }) =>
  db('INSERT INTO Armas (cod_a, nom_A, tipo, estd_ataq) VALUES ($1, $2, $3, $4) RETURNING *;', [cod_a, nom_A, tipo, estd_ataq])

export const updateById = (cod_a, nom_A, tipo, estd_ataq ) =>
  db('UPDATE Armas SET nom_A = $2, tipo = $3, estd_ataq = $4 WHERE cod_a = $1 RETURNING *;', [cod_a, nom_A, tipo, estd_ataq])

export const deleteById = (cod_a) => db('DELETE FROM Armas WHERE cod_a = $1 RETURNING *;', [cod_a])
