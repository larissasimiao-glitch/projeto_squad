import { PrismaClient } from '@prisma/client';
import { Product } from '../models/Product';

class ProductService {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    async createProduct(data: Product): Promise<Product> {
        return await this.prisma.product.create({
            data,
        });
    }

    async getProducts(): Promise<Product[]> {
        return await this.prisma.product.findMany();
    }

    async getProductById(id: number): Promise<Product | null> {
        return await this.prisma.product.findUnique({
            where: { id },
        });
    }

    async updateProduct(id: number, data: Partial<Product>): Promise<Product> {
        return await this.prisma.product.update({
            where: { id },
            data,
        });
    }

    async deleteProduct(id: number): Promise<Product> {
        return await this.prisma.product.delete({
            where: { id },
        });
    }
}

export default new ProductService();