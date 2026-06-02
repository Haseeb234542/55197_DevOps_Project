FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
# This line bypasses npm start entirely and directly runs your app
CMD ["node", "index.js"]