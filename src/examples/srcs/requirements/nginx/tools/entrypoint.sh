#!/bin/sh
set -eu

: "${DOMAIN_NAME:?variable absente, vérifier srcs/.env}"

ssl_dir=/etc/nginx/ssl

if [ ! -f "$ssl_dir/inception.crt" ]; then
    mkdir -p "$ssl_dir"
    openssl req -x509 -noenc -days 365 \
        -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 \
        -keyout "$ssl_dir/inception.key" \
        -out "$ssl_dir/inception.crt" \
        -subj "/C=FR/O=42/CN=${DOMAIN_NAME}" \
        -addext "subjectAltName=DNS:${DOMAIN_NAME}"
fi

envsubst '${DOMAIN_NAME}' \
    < /etc/nginx/nginx.conf.template \
    > /etc/nginx/nginx.conf

exec "$@"
