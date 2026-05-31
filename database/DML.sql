INSERT INTO Users (id, username, ping) VALUES
(DEFAULT, 'Pedrito13', 1234);

INSERT INTO Personajes (cod_p, nom_P, clase, nivel) VALUES
('P001', 'Gonzales', 'guerrero', 30),
('P002', 'Joaquin', 'guerrero', 28),
('P003', 'Lucas', 'mago', 10),
('P004', 'Ivan', 'arquero', 24),
('P005', 'Vicente', 'mago', 16);

INSERT INTO Armas (cod_a, nom_A, tipo, estd_ataq) VALUES
('A001', 'espada', 'corta distancia', 50),
('A002', 'hacha', 'corta distancia', 60),
('A003', 'arco', 'larga distancia', 20),
('A004', 'trueno', 'larga distancia', 45),
('A005', 'navaja', 'corta distancia', 40);

SELECT * FROM Users;
SELECT * FROM Personajes;
select * from Armas;