import { Router } from 'express';
import CartController from '../controllers/cartController';

const router = Router();
const cartController = new CartController();

// Route to add an item to the cart
router.post('/add', cartController.addToCart);

// Route to remove an item from the cart
router.delete('/remove/:id', cartController.removeFromCart);

// Route to get the current user's cart
router.get('/', cartController.getCart);

export default router;