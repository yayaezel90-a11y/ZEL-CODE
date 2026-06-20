FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY index.html server.js ./
COPY src ./src
COPY pages ./pages
COPY apps ./apps
COPY config ./config
COPY seeds ./seeds
EXPOSE 4173
ENV PORT=4173
CMD ["node", "server.js"]
