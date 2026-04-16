FROM php:8.4-fpm-alpine AS builder

RUN apk add --no-cache \
    git curl zip unzip \
    libpng-dev libjpeg-turbo-dev freetype-dev \
    libzip-dev oniguruma-dev \
    rabbitmq-c-dev libssh-dev \
    linux-headers \
    autoconf g++ make

RUN docker-php-ext-install \
    pdo pdo_mysql mbstring exif pcntl bcmath zip sockets

RUN pecl install amqp redis \
    && docker-php-ext-enable amqp redis

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www
COPY composer.json composer.lock ./
RUN composer install --no-dev --optimize-autoloader --no-scripts
COPY . .

RUN chown -R www-data:www-data /var/www \
    && chmod -R 755 /var/www/storage \
    && chmod -R 755 /var/www/bootstrap/cache


FROM php:8.4-fpm-alpine AS production

RUN apk add --no-cache \
    libpng libjpeg-turbo freetype libzip oniguruma \
    rabbitmq-c libssh

COPY --from=builder /usr/local/lib/php/extensions/ /usr/local/lib/php/extensions/
COPY --from=builder /usr/local/etc/php/conf.d/ /usr/local/etc/php/conf.d/

WORKDIR /var/www
COPY --from=builder /var/www .

USER www-data
EXPOSE 9000
CMD ["php-fpm"]