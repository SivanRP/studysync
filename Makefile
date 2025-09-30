dev:
	npm run dev

seed:
	npx prisma migrate dev --name init && npm run seed

docker-up:
	docker compose up -d --build

docker-down:
	docker compose down -v

test:
	npm run test

e2e:
	npm run test:e2e


