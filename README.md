# cash-fllow Backend

NestJS API powering the cash-fllow peer-to-peer marketplace: identity, listings, orders, escrow, payments, notifications and administration.

## Requirements

- Node.js 20 or newer
- PostgreSQL 15 or newer
- Redis
- RabbitMQ (optional, for event fan-out)
- Docker (optional, for local infrastructure)

## Quick start

```bash
git clone https://github.com/Cash-fllow/cash-fllow-backend.git
cd cash-fllow-backend
npm install
cp .env.example .env
docker compose up -d
npm run start:dev
```

The API listens on `http://localhost:3000` by default. Swagger UI is available at `/api`.

## Common commands

| Command | Purpose |
| --- | --- |
| `npm run start:dev` | Start with hot reload |
| `npm run build` | Compile the project |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Lint source and tests |
| `npm test` | Run unit tests |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run doctor` | Run environment diagnostics |
| `npm run pr:check` | Run the pre-PR confidence suite |

## Configuration

All supported variables are documented in [`.env.example`](./.env.example). Required values are validated at startup by `src/common/config/config-validation.rules.ts`. Never commit a populated `.env` file.

## Documentation

- [Architecture decisions](./docs/adr/README.md)
- [Local infrastructure](./docs/local-infra.md)
- [Database schema](./docs/database-schema.md)
- [Security](./docs/security.md)
- [Payment processing](./docs/PAYMENT_PROCESSING.md)
- [Contributing](./CONTRIBUTING.md)

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request. Use the issue templates for bugs, features, refactors and technical debt.

## License

MIT. See [LICENSE](./LICENSE). Maintained by gbengaeben.
