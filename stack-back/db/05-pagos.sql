CREATE DATABASE IF NOT EXISTS abastoya_pagos;
USE abastoya_pagos;

CREATE TABLE pagos (
  idpago INT AUTO_INCREMENT PRIMARY KEY,
  fecha DATE,
  monto DECIMAL(10,2),
  contrato varchar(20),
  cliente Varchar(20),
  estado ENUM('PENDIENTE', 'PAGADO') NOT NULL DEFAULT 'PENDIENTE'
);

INSERT INTO pagos (fecha, monto, contrato, cliente)
VALUES ('2025-09-19', 1000.00, '12', '1010291786');


