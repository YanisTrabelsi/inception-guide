#!/bin/sh
set -eu

site=/var/www/html

wp() {
    runuser -u www-data -- /usr/local/bin/wp --path="$site" "$@"
}

credential() {
    sed -n "s/^$1=//p" /run/secrets/credentials
}

chown www-data:www-data "$site"

if [ ! -f "$site/wp-includes/version.php" ]; then
    wp core download --version="$WP_VERSION" --locale=fr_FR
fi

if [ ! -f "$site/wp-config.php" ]; then
    wp config create \
        --dbhost=mariadb:3306 \
        --dbname="$MYSQL_DATABASE" \
        --dbuser="$MYSQL_USER" \
        --dbpass="$(cat /run/secrets/db_password)"
fi

if ! wp core is-installed; then
    wp core install \
        --url="https://$DOMAIN_NAME" \
        --title="$WP_TITLE" \
        --admin_user="$WP_ADMIN_USER" \
        --admin_email="$WP_ADMIN_EMAIL" \
        --admin_password="$(credential WP_ADMIN_PASSWORD)" \
        --skip-email
fi

if ! wp user get "$WP_USER" --field=ID > /dev/null 2>&1; then
    wp user create "$WP_USER" "$WP_USER_EMAIL" \
        --role=author \
        --user_pass="$(credential WP_USER_PASSWORD)"
fi

exec "$@"
