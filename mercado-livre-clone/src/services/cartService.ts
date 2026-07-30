import { Product } from '../models/Product';
import { User } from '../models/User';

export class CartService {
    private cart: { [userId: string]: Product[] } = {};

    public addToCart(userId: string, product: Product): void {
        if (!this.cart[userId]) {
            this.cart[userId] = [];
        }
        this.cart[userId].push(product);
    }

    public removeFromCart(userId: string, productId: string): void {
        if (this.cart[userId]) {
            this.cart[userId] = this.cart[userId].filter(product => product.id !== productId);
        }
    }

    public getCart(userId: string): Product[] {
        return this.cart[userId] || [];
    }

    public clearCart(userId: string): void {
        if (this.cart[userId]) {
            delete this.cart[userId];
        }
    }
}