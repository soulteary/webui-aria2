FROM --platform=$BUILDPLATFORM node:26-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS node-deps
WORKDIR /app
COPY package.json yarn.lock ./
RUN npm install --global --force yarn@1.22.22 && yarn install --frozen-lockfile

FROM node-deps AS node-build
COPY webpack.config.js .
COPY src src
RUN yarn build

FROM nginx:1.31.11-alpine@sha256:25a0ee122bb000ec1286aa01f6dd34c8e01fb1a2c730e723398c513093cdc2c8 AS webui
COPY --from=node-build /app/public /usr/share/nginx/html
COPY favicon.ico /usr/share/nginx/html
