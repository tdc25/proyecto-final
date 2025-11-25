# Usa una imagen base oficial de Node.js
FROM node:18-alpine

# Crea un directorio de trabajo
WORKDIR /app

# Copia los archivos de dependencias primero (optimiza caché)
COPY package*.json ./

# Instala las dependencias
RUN npm install --production

# Copia todo el código del microservicio
COPY . .

# Expón el puerto (cámbialo si tu app usa otro)
EXPOSE 3008

# El comando para arrancar la app (ajusta si es diferente)
CMD ["node", "index.js"]
