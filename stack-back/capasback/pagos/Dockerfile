# Usa una imagen oficial de Node.js
FROM node:18-alpine

# Establece el directorio de trabajo
WORKDIR /app

COPY . .



# Copia las dependencias primero para aprovechar el caché de Docker
COPY package*.json ./

# Instala solo dependencias para producción
RUN npm install --production



# Expón el puerto usado por la app de pagos
EXPOSE 3004

# Arranca la aplicación
CMD ["node", "index.js"]
