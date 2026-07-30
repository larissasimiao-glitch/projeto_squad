import { OrderService } from '../src/services/orderService';
import { Order } from '../src/models/Order';

describe('Order Service', () => {
    let orderService: OrderService;

    beforeEach(() => {
        orderService = new OrderService();
    });

    it('should create an order', async () => {
        const orderData = {
            userId: 'user123',
            productIds: ['product1', 'product2'],
            status: 'pending',
        };

        const createdOrder = await orderService.createOrder(orderData);
        expect(createdOrder).toHaveProperty('id');
        expect(createdOrder.userId).toBe(orderData.userId);
        expect(createdOrder.productIds).toEqual(orderData.productIds);
        expect(createdOrder.status).toBe(orderData.status);
    });

    it('should get an order by id', async () => {
        const orderData = {
            userId: 'user123',
            productIds: ['product1', 'product2'],
            status: 'pending',
        };

        const createdOrder = await orderService.createOrder(orderData);
        const fetchedOrder = await orderService.getOrderById(createdOrder.id);
        expect(fetchedOrder).toEqual(createdOrder);
    });

    it('should get user orders', async () => {
        const userId = 'user123';
        const orderData1 = {
            userId,
            productIds: ['product1'],
            status: 'completed',
        };
        const orderData2 = {
            userId,
            productIds: ['product2'],
            status: 'pending',
        };

        await orderService.createOrder(orderData1);
        await orderService.createOrder(orderData2);

        const userOrders = await orderService.getUserOrders(userId);
        expect(userOrders.length).toBe(2);
        expect(userOrders[0].userId).toBe(userId);
        expect(userOrders[1].userId).toBe(userId);
    });
});