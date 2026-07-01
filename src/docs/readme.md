# Documentação da API

Este projeto é uma API REST para gerenciamento de pedidos usando arquitetura orientada a eventos.

## Endpoints principais

- `POST /api/v1/orders` - criar pedido
- `GET /api/v1/orders` - listar pedidos
- `GET /api/v1/orders/{id}` - buscar pedido
- `PATCH /api/v1/orders/{id}/status` - atualizar status do pedido
- `DELETE /api/v1/orders/{id}` - cancelar pedido
- `GET /api/v1/health` - health check
- `GET /api/v1/docs` - documentação Swagger

## Eventos publicados

- `OrderCreated`
- `OrderPaid`
- `OrderCancelled`
- `OrderShipped`

## Configurações

O projeto usa `.env` para variáveis de ambiente e `config/index.js` para carregar valores.

## Observações

Os serviços de `listeners/` são independentes do fluxo principal e podem ser migrados para microsserviços.
