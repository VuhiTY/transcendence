PATH_YML = -f ./srcs/docker-compose.yml
# PATH_DATA = /home/login/data
DC = docker compose $(PATH_YML)

all: up

up: down
	@$(DC) up -d

down:
	@$(DC) down

cup: down
	@$(DC) --build -d

cdown:
	$(DC) down -v --remove-orphans

build: cdown
	@$(DC) build --no-cache

re: fclean build up

log:
	$(DC) logs frontend

backlog:
	$(DC) logs backend

fclean: cdown
	docker volume rm -f transcendence_DB_data transcendence_BE_app transcendence_FE_app
	docker system prune -a --volumes -f
	rm -rf srcs/requirements/backend/uploads/* || true

sclean: fclean
	sudo rm -rf srcs/requirements/backend/uploads/*

# sclean: fclean
#	sudo -k rm -rf $(PATH_DATA)/*
#	sudo mkdir -p $(PATH_DATA)

.PHONY: all up down cup cdown build re log fclean