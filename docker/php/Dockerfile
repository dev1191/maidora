# Stage 1: Composer dependencies + Wayfinder generation
FROM dunglas/frankenphp:1-php8.4-alpine AS composer

RUN install-php-extensions \
    bcmath \
    exif \
    gd \
    intl \
    opcache \
    pcntl \
    pdo_mysql \
    pdo_pgsql \
    redis \
    zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

ENV COMPOSER_ALLOW_SUPERUSER=1 \
    COMPOSER_MEMORY_LIMIT=-1 \
    COMPOSER_NO_INTERACTION=1 \
    COMPOSER_NO_PROGRESS=1

WORKDIR /var/www/html

COPY composer.json composer.lock ./

RUN composer install --no-dev --prefer-dist --optimize-autoloader --no-interaction --no-scripts \
    && mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

# Copy app source
COPY . /var/www/html

# Create minimal .env for Wayfinder generation during build
RUN printf 'APP_ENV=production\nAPP_DEBUG=false\nAPP_KEY=base64:OFJhZ1p5bGp5WjN3eFp5YW55eXp6eXp6eXp6eXp6eA==\nDB_CONNECTION=sqlite\nDB_DATABASE=/dev/null\n' > .env

# Generate Wayfinder TypeScript route/action files from PHP controllers
RUN php artisan wayfinder:generate

# Stage 2: Node.js assets
FROM node:22-alpine AS node

RUN apk add --no-cache python3 make g++

WORKDIR /var/www/html

COPY package.json package-lock.json vite.config.ts tsconfig.json .npmrc ./

# Copy resources from host
COPY resources ./resources

# Overwrite with Wayfinder-generated files from composer stage
COPY --from=composer /var/www/html/resources/js/actions ./resources/js/actions
COPY --from=composer /var/www/html/resources/js/routes ./resources/js/routes
COPY --from=composer /var/www/html/resources/js/wayfinder ./resources/js/wayfinder

COPY public ./public

# Vite embeds VITE_REVERB_* into the frontend bundle at build time,
# so they must be available in THIS stage (not only the runtime stage).
ARG VITE_REVERB_APP_KEY=""
ARG VITE_REVERB_HOST=""
ARG VITE_REVERB_PORT="443"
ARG VITE_REVERB_SCHEME="https"

ENV VITE_REVERB_APP_KEY="${VITE_REVERB_APP_KEY}" \
    VITE_REVERB_HOST="${VITE_REVERB_HOST}" \
    VITE_REVERB_PORT="${VITE_REVERB_PORT}" \
    VITE_REVERB_SCHEME="${VITE_REVERB_SCHEME}"

RUN npm install --no-audit --no-fund --legacy-peer-deps \
    && WAYFINDER_COMMAND='echo Wayfinder files pre-generated in composer stage' npm run build \
    && rm -rf node_modules

# Stage 3: Runtime
FROM dunglas/frankenphp:1-php8.4-alpine

RUN apk add --no-cache mariadb-client mariadb-connector-c

RUN install-php-extensions \
    bcmath \
    exif \
    gd \
    intl \
    opcache \
    pcntl \
    pdo_mysql \
    pdo_pgsql \
    redis \
    zip

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

ENV COMPOSER_ALLOW_SUPERUSER=1 \
    COMPOSER_MEMORY_LIMIT=-1 \
    COMPOSER_NO_INTERACTION=1

WORKDIR /var/www/html

# Copy app source (vendor/node_modules excluded by .dockerignore)
COPY . /var/www/html

# Overlay production dependencies and built assets from build stages
COPY --from=composer /var/www/html/vendor ./vendor
COPY --from=node /var/www/html/public/build ./public/build

COPY storage/app/public/branding /opt/maidora/default-branding
COPY docker/frankenphp/Caddyfile /etc/caddy/Caddyfile

ARG VITE_REVERB_APP_KEY=""
ARG VITE_REVERB_HOST=""
ARG VITE_REVERB_PORT="443"
ARG VITE_REVERB_SCHEME="https"

ENV VITE_REVERB_APP_KEY="${VITE_REVERB_APP_KEY}" \
    VITE_REVERB_HOST="${VITE_REVERB_HOST}" \
    VITE_REVERB_PORT="${VITE_REVERB_PORT}" \
    VITE_REVERB_SCHEME="${VITE_REVERB_SCHEME}"

RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

EXPOSE 8000

CMD ["frankenphp", "run", "--config", "/etc/caddy/Caddyfile"]
