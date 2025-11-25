CREATE DATABASE IF NOT EXISTS abastoya_usuarios;
USE abastoya_usuarios;
CREATE TABLE usuarios (
  id int(11) NOT NULL AUTO_INCREMENT,
  Usuario varchar(50) NOT NULL,
  Nombre varchar(100) NOT NULL,
  Tipo enum('ADMIN','CLIENTE','PROVEEDOR') NOT NULL,
  Id_usuario varchar(20) NOT NULL,
  Telefono varchar(20) DEFAULT NULL,
  Direccion varchar(150) DEFAULT NULL,
  Email varchar(100) NOT NULL,
  Password varchar(255) NOT NULL,
  estado enum('disable','enable') NOT NULL DEFAULT 'disable',
  PRIMARY KEY (`id`),
  UNIQUE KEY `Usuario` (`Usuario`),
  UNIQUE KEY `Id_usuario` (`Id_usuario`),
  UNIQUE KEY `Email` (`Email`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO usuarios (Usuario, Nombre, Tipo, Id_usuario, Telefono, Direccion, Email, Password, estado) VALUES
('admin', 'Administrador Principal', 'ADMIN', 'ADM001', '1234567890', 'Calle Falsa 123', 'admin@gmail.com', '123456', 'enable');