import { eventBus } from './eventBus.js';
import { OrderEvents } from './orderEvents.js';
import { notificationListener } from '../listeners/notificationService.js';
import { inventoryListener } from '../listeners/inventoryService.js';
import { auditListener } from '../listeners/auditService.js';
import { metricsListener } from '../listeners/metricsService.js';

export const registerEventListeners = () => {
  eventBus.subscribe(OrderEvents.CREATED, notificationListener);
  eventBus.subscribe(OrderEvents.CREATED, inventoryListener);
  eventBus.subscribe(OrderEvents.CREATED, auditListener);
  eventBus.subscribe(OrderEvents.CREATED, metricsListener);

  eventBus.subscribe(OrderEvents.PAID, notificationListener);
  eventBus.subscribe(OrderEvents.PAID, auditListener);
  eventBus.subscribe(OrderEvents.PAID, metricsListener);

  eventBus.subscribe(OrderEvents.CANCELLED, notificationListener);
  eventBus.subscribe(OrderEvents.CANCELLED, inventoryListener);
  eventBus.subscribe(OrderEvents.CANCELLED, auditListener);
  eventBus.subscribe(OrderEvents.CANCELLED, metricsListener);

  eventBus.subscribe(OrderEvents.SHIPPED, notificationListener);
  eventBus.subscribe(OrderEvents.SHIPPED, auditListener);
  eventBus.subscribe(OrderEvents.SHIPPED, metricsListener);
};
