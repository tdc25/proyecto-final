FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --production

COPY . .

EXPOSE 3005
##Cambia el puerto si tu app usa otro
CMD ["node", "index.js"]
