# Considerações para Produção

## Escalabilidade

- O servidor HTTP pode ser replicado horizontalmente com load balancing.
- A lógica de negócio está desacoplada do transporte HTTP e pode ser testada isoladamente.
- Listeners podem evoluir para serviços independentes, cada um com sua própria escala.
- O barramento de eventos interno pode ser trocado por um sistema externo (Kafka, RabbitMQ) para maior throughput e persistência de eventos.

## Observabilidade

- A aplicação já possui logger estruturado com Winston.
- Em produção, adicione monitoramento de métricas (Prometheus, Grafana) e tracing distribuído.

## Segurança

- `helmet` protege cabeçalhos HTTP.
- `cors` permite controle de origens.
- `express-rate-limit` protege contra abuso de API.

## Melhorias sugeridas

- Persistir dados em banco de dados (PostgreSQL, MongoDB, etc.)
- Adicionar autenticação/ autorização (JWT, OAuth2)
- Implementar cache para leituras frequentes
- Usar serviço de mensageria externa para eventos
- Automatizar deploy com CI/CD
