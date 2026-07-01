import { Router } from 'express';
import { OrderController } from '../controllers/orderController.js';
import { OrderService } from '../services/orderService.js';
import { validateOrderRequest, validateStatusUpdate } from '../middlewares/validateOrder.js';

const router = Router();
const orderController = new OrderController(new OrderService());

/**
 * @openapi
 * /orders:
 *   post:
 *     summary: Criar um novo pedido.
 *     tags:
 *       - Orders
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customerName:
 *                 type: string
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     productId:
 *                       type: string
 *                     quantity:
 *                       type: integer
 *               total:
 *                 type: number
 *             required:
 *               - customerName
 *               - items
 *               - total
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso.
 *       400:
 *         description: Requisição inválida.
 */
router.post('/', validateOrderRequest, orderController.createOrder);

/**
 * @openapi
 * /orders:
 *   get:
 *     summary: Listar todos os pedidos.
 *     tags:
 *       - Orders
 *     responses:
 *       200:
 *         description: Lista de pedidos.
 */
router.get('/', orderController.listOrders);

/**
 * @openapi
 * /orders/{id}:
 *   get:
 *     summary: Consultar pedido por ID.
 *     tags:
 *       - Orders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pedido encontrado.
 *       404:
 *         description: Pedido não encontrado.
 */
router.get('/:id', orderController.getOrder);

/**
 * @openapi
 * /orders/{id}/status:
 *   patch:
 *     summary: Atualizar status do pedido.
 *     tags:
 *       - Orders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *             required:
 *               - status
 *     responses:
 *       200:
 *         description: Status atualizado.
 *       400:
 *         description: Requisição inválida.
 *       404:
 *         description: Pedido não encontrado.
 */
router.patch('/:id/status', validateStatusUpdate, orderController.updateOrderStatus);

/**
 * @openapi
 * /orders/{id}:
 *   delete:
 *     summary: Cancelar um pedido.
 *     tags:
 *       - Orders
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Pedido cancelado.
 *       404:
 *         description: Pedido não encontrado.
 */
router.delete('/:id', orderController.cancelOrder);

export default router;
