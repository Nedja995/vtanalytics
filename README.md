
# Otwint Dashboard
Progressive Web Application

### Requirements
- Elasticsearch
- Firebase

### Install

1. Install the dependencies:
```bash
npm install
```

2. Configure .env (look at `.env.example`) file

### Run
- Node App
```bash
$ npm start
```

- Docker Image
```bash
$ docker run image
```

### Build
1. Build Node App:
```bash
$ npm run build
```

### Docker image
- Build Node App

- Build
```
$ docker build --rm -f "Dockerfile" -t vtanalytics:latest .
```

- Run
```
docker run --rm -d -p 80:80/tcp vtanalytics:latest
```

## Troubleshooting
- Allow Cross-Origin Resource Sharing (CORS)  in `etc/elasticsearch.yml`
```
http.cors.enabled : true  
http.cors.allow-origin: "*"
http.cors.allow-methods: OPTIONS, HEAD, GET, POST, PUT, DELETE
http.cors.allow-headers: X-Requested-With,X-Auth-Token,Content-Type, Content-Length
```

## React-PWA
Template project
*[https://github.com/Atyantik/react-pwa](https://github.com/Atyantik/react-pwa)*

### Cheatsheets
- Run Docker Elasticsearch
```
code
```
- Run Docker Kibana
```
code
```
- 

#### License
This project is licensed under the MIT license, Copyright (c) 2018 [Nedja995](https://github.com/Nedja995/)
