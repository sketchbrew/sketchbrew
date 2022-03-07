#!/bin/bash

docker container stop node-app
docker container rm node-app

docker build -t nodebackend .
docker run -d -p 8000:8000 --restart always --name node-app nodebackend