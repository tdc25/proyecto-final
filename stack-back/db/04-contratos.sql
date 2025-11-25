CREATE DATABASE IF NOT EXISTS abastoya_contratos;
USE abastoya_contratos;

CREATE TABLE contratos (
  id int(11) NOT NULL AUTO_INCREMENT,
  radicado varchar(20) NOT NULL,
  clienteId int(11) NOT NULL,
  tipoContrato enum('unico','semanal','semestral','anual') NOT NULL,
  metodoPago varchar(50) NOT NULL,
  montoTotal decimal(12,2) NOT NULL,
  estado enum('PENDIENTE', 'APROBADO', 'RECHAZADO', 'CANCELADO') NOT NULL DEFAULT 'PENDIENTE',
  fechaCreacion timestamp NOT NULL DEFAULT current_timestamp(),
  Proveedor_id int(11) DEFAULT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY radicado (radicado)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE contrato_productos (
  id int(11) NOT NULL AUTO_INCREMENT,
  contratoId int(11) NOT NULL,
  productoId int(11) NOT NULL,
  nombreProducto varchar(100) NOT NULL,
  cantidad int(11) NOT NULL,
  precioUnitario decimal(12,2) NOT NULL,
  subtotal decimal(12,2) NOT NULL,
  PRIMARY KEY (id),
  KEY contratoId (contratoId),
  CONSTRAINT contrato_productos_ibfk_1 FOREIGN KEY (contratoId) REFERENCES contratos (id) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
