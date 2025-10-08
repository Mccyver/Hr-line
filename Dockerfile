FROM node:18-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run init-db
EXPOSE 3000
CMD ["npm","start"]