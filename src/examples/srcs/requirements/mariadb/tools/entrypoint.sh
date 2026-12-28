#!/bin/sh
set -eu

data_dir=/var/lib/mysql
marker="$data_dir/.inception-ready"

if [ ! -f "$marker" ]; then
    db_password=$(cat /run/secrets/db_password)
    root_password=$(cat /run/secrets/db_root_password)

    chown mysql:mysql "$data_dir"
    mariadb-install-db --user=mysql --datadir="$data_dir" --skip-test-db > /dev/null

    mariadbd --user=mysql --bootstrap <<SQL
FLUSH PRIVILEGES;
CREATE DATABASE IF NOT EXISTS \`${MYSQL_DATABASE}\`;
CREATE USER IF NOT EXISTS '${MYSQL_USER}'@'%';
ALTER USER '${MYSQL_USER}'@'%' IDENTIFIED BY '${db_password}';
GRANT ALL PRIVILEGES ON \`${MYSQL_DATABASE}\`.* TO '${MYSQL_USER}'@'%';
ALTER USER 'root'@'localhost' IDENTIFIED BY '${root_password}';
FLUSH PRIVILEGES;
SQL

    touch "$marker"
fi

exec "$@"
