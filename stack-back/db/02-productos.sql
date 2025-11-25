CREATE DATABASE IF NOT EXISTS abastoya_productos;
USE abastoya_productos;

CREATE TABLE IF NOT EXISTS productos_proveedor (
  id INT AUTO_INCREMENT PRIMARY KEY,
  categoria VARCHAR(100) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  presentacion VARCHAR(50) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  proveedor_id INT NOT NULL
);

CREATE TABLE IF NOT EXISTS producto (
  id INT NOT NULL AUTO_INCREMENT,
  Nombre VARCHAR(100) NOT NULL,
  Presentacion VARCHAR(50) NOT NULL,
  Cantidad INT NOT NULL,
  Unidad_de_medida VARCHAR(50) NOT NULL,
  Precio_con_calidad_extra DOUBLE NOT NULL,
  Precio_con_calidad_primera DOUBLE NOT NULL,
  Precio_por_unidad DOUBLE NOT NULL,
  Variacion_precio_dia_anterior ENUM('Estable', 'Subio', 'Bajo') NOT NULL,
  Categoria ENUM('POLLO', 'PESCADOS Y MARISCOS', 'GRANOS Y PROCESADOS', 'PLATANOS', 'TUBERCULOS', 'FRUTAS', 'HORTALIZAS', 'CARNICOS', 'HUEVOS', 'LACTEOS') NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

INSERT INTO producto (Nombre, Presentacion, Cantidad, Unidad_de_medida, Precio_con_calidad_extra, Precio_con_calidad_primera, Precio_por_unidad, Variacion_precio_dia_anterior, Categoria) VALUES
('CADERA', 'KILO', 1, 'KILO', 30000, 30000, 30000, 'Estable', 'CARNICOS'),
('CHATAS', 'KILO', 1, 'KILO', 37000, 37000, 37000, 'Estable', 'CARNICOS'),
('COSTILLA', 'KILO', 1, 'KILO', 18000, 18000, 18000, 'Estable', 'CARNICOS'),
('LOMO', 'KILO', 1, 'KILO', 46000, 46000, 46000, 'Estable', 'CARNICOS'),
('PIERNA', 'KILO', 1, 'KILO', 30000, 30000, 30000, 'Estable', 'CARNICOS'),
('SOBREBARRIGA', 'KILO', 1, 'KILO', 24000, 24000, 24000, 'Estable', 'CARNICOS');
