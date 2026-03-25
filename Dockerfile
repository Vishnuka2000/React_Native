FROM node:22
WORKDIR /app
COPY package*.json ./
RUN npm install
EXPOSE 8081
COPY . .
CMD ["npx", "expo" ,"start"]
