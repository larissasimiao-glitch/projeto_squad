import { Request, Response } from 'express';
import { OrderService } from '../services/orderService';

export class OrderController {
    private orderService: OrderService;

    constructor() {
        this.orderService = new OrderService();
    }

    public async createOrder(req: Request, res: Response): Promise<Response> {
        try {
            const orderData = req.body;
            const newOrder = await this.orderService.createOrder(orderData);
            return res.status(201).json(newOrder);
        } catch (error) {
            return res.status(500).json({ message: 'Error creating order', error });
        }
    }

    public async getOrderById(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            const order = await this.orderService.getOrderById(id);
            if (!order) {
                return res.status(404).json({ message: 'Order not found' });
            }
            return res.status(200).json(order);
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching order', error });
        }
    }

    public async getUserOrders(req: Request, res: Response): Promise<Response> {
        try {
            const userId = req.user.id; // Assuming user ID is stored in req.user
            const orders = await this.orderService.getUserOrders(userId);
            return res.status(200).json(orders);
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching user orders', error });
        }
    }
}