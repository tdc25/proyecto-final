CREATE DATABASE IF NOT EXISTS abastoya_entregas;
USE abastoya_entregas;

CREATE TABLE IF NOT EXISTS entregas (
  id int(11) NOT NULL AUTO_INCREMENT,
  usuarioId int(11) NOT NULL,
  descripcion varchar(255) NOT NULL,
  nombreUsuario varchar(100) DEFAULT NULL,
  emailUsuario varchar(100) DEFAULT NULL,
  telefonoUsuario varchar(50) DEFAULT NULL,
  createdAt timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (id)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


CREATE TABLE IF NOT EXISTS mensajes (
  id int(11) NOT NULL AUTO_INCREMENT,
  remitente varchar(100) NOT NULL,
  mensaje text NOT NULL,
  createdAt timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (id)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;