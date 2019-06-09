FROM node:latest
WORKDIR /app
COPY ./dist .
VOLUME ["/app"]
EXPOSE 3003
CMD [ "nodejs", "server.js" ]

# FROM node:10.13-alpine
# ENV NODE_ENV production
# WORKDIR /usr/src/app
# COPY ["package.json", "package-lock.json*", "npm-shrinkwrap.json*", "./"]
# RUN npm install && npm run build
# COPY . .
# EXPOSE 3003
# CMD node dist/server.js
