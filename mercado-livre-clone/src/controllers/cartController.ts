import { Request, Response } from 'express';
import CartService from '../services/cartService';

class CartController {
    private cartService: CartService;

    constructor() {
        this.cartService = new CartService();
    }

    public addToCart = async (req: Request, res: Response): Promise<Response> => {
        const { userId, productId, quantity } = req.body;
        try {
            const cart = await this.cartService.addToCart(userId, productId, quantity);
            return res.status(201).json(cart);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    };

    public removeFromCart = async (req: Request, res: Response): Promise<Response> => {
        const { userId, productId } = req.params;
        try {
            await this.cartService.removeFromCart(userId, productId);
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    };

    public getCart = async (req: Request, res: Response): Promise<Response> => {
        const { userId } = req.params;
        try {
            const cart = await this.cartService.getCart(userId);
            return res.status(200).json(cart);
        } catch (error) {
            return res.status(500).json({ message: error.message });
        }
    };
}

export default CartController;