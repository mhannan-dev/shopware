# Shopware App — Docker Commands

## Start
```bash
docker compose up -d
```

## Stop
```bash
docker compose down
```

## Restart
```bash
docker compose restart
```

## View Logs
```bash
docker compose logs -f
```

## Rebuild Image
```bash
docker compose up -d --build
```

## Access Container Shell
```bash
docker compose exec shopware bash
```

## URLs
- Storefront: http://localhost:8095
- Admin: http://localhost:8095/admin
