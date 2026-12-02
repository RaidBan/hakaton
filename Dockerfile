FROM nginx:alpine

WORKDIR /usr/share/nginx/html
RUN rm -f index.html 50x.html

COPY index.html login.html game.html study.html game.js quest-puzzles.js shurale.json ./
COPY css/ ./css/
COPY data/ ./data/
COPY img/ ./img/
COPY js/ ./js/
COPY legends/ ./legends/
COPY map1/ ./map1/
COPY mini-games/ ./mini-games/
COPY pers/ ./pers/
