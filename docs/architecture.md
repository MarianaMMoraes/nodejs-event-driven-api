# Arquitetura do Projeto

## Camadas e responsabilidades

- `routes/` - expõe os endpoints HTTP e define contratos de API.
- `controllers/` - traduz requests em chamadas de serviço e formata responses.
- `services/` - contém lógica de negócio, valida regras de domínio e publica eventos.
- `repositories/` - abstrai a persistência de dados (atualmente em memória) e fornece acesso centralizado aos pedidos.
- `events/` - implementa o barramento de eventos e define eventos do domínio.
- `listeners/` - serviços consumidores que processam eventos de forma desacoplada.
- `middlewares/` - tratamento de erros, validação, health check, logging e segurança.
- `config/` - configuração centralizada por variáveis de ambiente.
- `utils/` - utilitários transversais, como logger estruturado.

## Orientação a eventos

A aplicação publica eventos do domínio sempre que o estado de um pedido muda:

- `OrderCreated`
- `OrderPaid`
- `OrderCancelled`
- `OrderShipped`

Cada evento é tratado por listeners independentes, permitindo que a lógica de negócio e o processamento assíncrono cresçam separadamente.

## Preparação para microsserviços

O barramento interno com `EventEmitter` é uma camada de abstração. No futuro, ele pode ser substituído por Kafka ou RabbitMQ sem alterar os `services` e `controllers`.

A separação clara entre publicação de eventos e consumo garante que novos consumidores possam ser adicionados sem mudanças no fluxo principal.
