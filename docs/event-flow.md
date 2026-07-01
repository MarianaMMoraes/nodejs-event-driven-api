# Fluxo de Eventos

## Criação de pedido

1. O cliente chama `POST /api/v1/orders`.
2. O `OrderController` valida a entrada e delega ao `OrderService`.
3. `OrderService` cria o pedido no repositório e publica `OrderCreated`.
4. Os listeners registrados recebem o evento e executam ações independentes:
   - `NotificationService` envia ou registra notificações.
   - `InventoryService` atualiza o estoque.
   - `AuditService` registra trilhas de auditoria.
   - `MetricsService` captura métricas de telemetria.

## Atualização de status

Quando o status de um pedido muda:

- Para `paid`: publica `OrderPaid`.
- Para `cancelled`: publica `OrderCancelled`.
- Para `shipped`: publica `OrderShipped`.

Os consumidores são reutilizados sempre que aplicável, mantendo o fluxo uniforme e desacoplado.

## Desacoplamento

Os listeners não fazem parte do caminho de resposta HTTP. Isso permite processamento assíncrono e maior resiliência em cargas elevadas.
