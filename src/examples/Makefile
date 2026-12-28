LOGIN    := $(shell sed -n 's/^LOGIN=//p' srcs/.env)
ifeq ($(LOGIN),)
$(error LOGIN introuvable : créer srcs/.env à partir de srcs/.env.example)
endif

DATA_DIR := /home/$(LOGIN)/data
COMPOSE  := docker compose -f srcs/docker-compose.yml
export BUILDX_NO_DEFAULT_ATTESTATIONS := 1

all: up

$(DATA_DIR)/mariadb $(DATA_DIR)/wordpress:
	mkdir -p $@

build:
	$(COMPOSE) build

up: build | $(DATA_DIR)/mariadb $(DATA_DIR)/wordpress
	$(COMPOSE) up -d

down:
	$(COMPOSE) down

clean:
	$(COMPOSE) down --rmi all --volumes

fclean: clean
	sudo rm -rf $(DATA_DIR)/mariadb $(DATA_DIR)/wordpress

re: fclean all

logs:
	$(COMPOSE) logs -f

ps:
	$(COMPOSE) ps

.PHONY: all build up down clean fclean re logs ps
