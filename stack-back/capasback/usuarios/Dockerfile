#Intalar imagen liviana de node
FROM node:18-alpine AS deps
WORKDIR /app
COPY package*.json ./

#NPM moderno
RUN npm ci --omit=dev

#RunTime minima
FROM node:18-alpine
WORKDIR /app

#Copia solo lo necesario
COPY --from=deps /app/node_modules ./node_modules
COPY . . 

#Buenas practicas de seguridad: usuario no-root
RUN addgroup -S nodegrp && adduser -S nodeusr -G nodegrp
USER nodeusr

#Configuracion del puerto
ENV PORT=3001 \
    NODE_ENV=production

#Variavles tipicas de la base de datos
ENV DB_HOST=DB \
DB_USER=root \
DB_PASSWORD=Herrera786 \
DB_NAME=usuarios \
DB_PORT=3306

EXPOSE 3001
CMD ["npm", "start"]
