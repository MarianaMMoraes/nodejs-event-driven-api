# API Escalável de Pedidos

Projeto backend em Node.js e Express com arquitetura orientada a eventos para gerenciamento de pedidos de loja virtual.

## Arquitetura

A aplicação utiliza camadas separadas:

- `routes/` - definição de rotas REST e documentação OpenAPI
- `controllers/` - interface entre HTTP e a lógica de negócio
- `services/` - orquestração de regras de negócio e eventos
- `repositories/` - abstração de persistência de dados (em memória)
- `events/` - barramento de eventos interno e definição de eventos
- `listeners/` - serviços independentes que consomem eventos (Notification, Inventory, Audit, Metrics)
- `middlewares/` - validação, tratamento de erros, health check, logging
- `config/` - carregamento de variáveis de ambiente
- `utils/` - logger centralizado

## Fluxo de eventos

1. Um pedido é criado via `POST /api/v1/orders`
2. `OrderService` persiste o pedido e publica `OrderCreated`
3. Os listeners registrados reagem ao evento de forma desacoplada
4. Ao atualizar status para `paid`, publica `OrderPaid`
5. Ao cancelar, publica `OrderCancelled`
6. Ao marcar como `shipped`, publica `OrderShipped`

## Como executar

1. Instale dependências:

```bash
npm install
```

2. Execute a aplicação:

```bash
npm start
```

3. Acesse:

- API: `http://localhost:4000/api/v1/orders`
- Swagger: `http://localhost:4000/api/v1/docs`
- Health check: `http://localhost:4000/api/v1/health`

## Como rodar os testes

```bash
npm test
```

## Autenticação JWT

A API agora exige token JWT para acessar `POST`, `GET`, `PATCH` e `DELETE` em `/api/v1/orders`.

1. Faça login:

```bash
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

2. Use o token retornado no header `Authorization`:

```bash
curl -X POST http://localhost:4000/api/v1/orders \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"customerName":"João","items":[{"productId":"prod-1","quantity":2}],"total":200}'
```

3. Variáveis de ambiente adicionais:

- `JWT_SECRET` - chave secreta para assinar o token
- `JWT_EXPIRES_IN` - tempo de expiração do token, exemplo `1h`

## Documentação Swagger

A documentação está disponível em `/api/v1/docs` e inclui descrições de rotas, parâmetros, exemplos e respostas.

## Documentos adicionais

Documentação de arquitetura e eventos também está disponível no diretório `docs/`:

- `docs/architecture.md` - arquitetura em camadas e orientada a eventos
- `docs/event-flow.md` - fluxo de eventos internos e consumidores
- `docs/production.md` - considerações de produção e escalabilidade

## Decisions arquiteturais

- Event-driven com `EventEmitter` para desacoplar publicadores e consumidores
- Princípios SOLID: responsabilidade única, abstração e injeção de dependências
- Camadas de serviços, repositórios e controllers para facilitar manutenção e teste
- Middleware centralizado para validação, logging e tratamento de erros
- Logger estruturado com Winston
- Preparado para futura troca para Kafka/RabbitMQ sem alterar a lógica de negócios

## Escalabilidade

A arquitetura permite:

- serviços independentes e desacoplados
- processamento assíncrono de eventos
- configuração centralizada via `.env`
- replicação horizontal do servidor HTTP
- listeners independentes que podem migrar para microsserviços
- adição de filas externas para garantir entrega de eventos em larga escala

## Possíveis melhorias para produção

- substituir armazenamento em memória por banco de dados relacional ou NoSQL
- adicionar autenticação e autorização
- usar um barramento de eventos externo (Kafka, RabbitMQ)
- implementar monitoramento e métricas reais
- adicionar testes de contrato e e2e
- configurar CI/CD e análise de vulnerabilidades

## Docker

A aplicação suporta Docker e Docker Compose para desenvolvimento e testes rápidos.
